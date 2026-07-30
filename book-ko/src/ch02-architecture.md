# 2장: 전체 아키텍처

## 원저자 문서의 지도

원 repository는 CLI entrypoint에서 query engine, tool, command, state와 Ink
UI로 이어지는 pipeline을 핵심 구조로 제시한다.

```text
CLI 입력
  -> 초기화와 설정
  -> Query Engine
  -> model stream
  -> tool / command 실행
  -> state 갱신
  -> terminal UI projection
```

`src/main.tsx`는 CLI argument와 실행 mode를 고르고, `src/entrypoints/`가
환경·설정·service를 준비한다. `QueryEngine.ts`는 model request와 stream을
조정하고, `Tool.ts` 및 `src/tools/`는 model이 호출할 실행 boundary를 제공한다.
`commands.ts`와 `src/commands/`는 사람이 입력하는 slash command 표면이다.

```mermaid
flowchart TB
    CLI["main.tsx · CLI args"] --> EP["entrypoints · setup"]
    EP --> Q["query.ts · agent loop"]
    Q --> API["provider stream"]
    Q --> T["Tool.ts · executors"]
    Q --> ST["session · state"]
    Q --> UI["Ink / bridge projection"]
```

## 실제 source: bootstrap은 loop보다 먼저 경계를 세운다

```typescript
export async function main() {
  profileCheckpoint('main_function_start')
  process.env.NoDefaultCurrentDirectoryInExePath = '1'
  initializeWarningHandler()
  process.on('exit', () => {
    resetCursor()
  })
}
```

[`main()`][actual-main]은 Windows command lookup 방어, warning handler, signal,
URL/CLI argument 처리부터 시작한다. source tree를 `query.ts`부터 읽기만 하면
실행 전에 확립되는 process와 security lifecycle을 놓치게 된다.

## 상태와 화면을 구분한다

repository 문서는 global state, session state와 component-local state를
서로 다른 수명주기로 설명한다. 화면 component는 state의 소비자이며 실행
진실 그 자체가 아니다.

이 구분은 Education Shell에도 적용된다. 화면의 “running” badge만 보고 provider
session이 살아 있다고 단정하지 않는다. runtime session ID, stream event와
terminal result가 실제 실행 계약이다.

## Build와 feature gate

runtime은 Bun과 TypeScript를 중심으로 하고, 일부 feature는 compile-time gate와
lazy import로 분리된다. source에 코드가 존재한다고 현재 build에서 활성화되어
있다는 뜻은 아니다. feature flag와 실제 registration 경로를 함께 확인해야 한다.

## 읽을 때 확인할 질문

- 이 module은 startup에 항상 import되는가, 필요할 때만 load되는가?
- model-facing schema와 실제 executor가 같은 기능을 가리키는가?
- state는 session, process, project 중 어느 수명주기를 가지는가?
- UI projection이 raw execution error를 숨기거나 바꾸지는 않는가?

## 원문

- [Architecture guide][architecture]
- [`src/main.tsx`][main]
- [`src/QueryEngine.ts`][query]
- [`src/Tool.ts`][tool]

[architecture]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/docs/architecture.md
[main]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/src/main.tsx
[query]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/src/QueryEngine.ts
[tool]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/src/Tool.ts
[actual-main]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/src/main.tsx#L585-L615
