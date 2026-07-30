# 9장: 소스 학습 경로

## 기능 이름보다 호출 경로를 따라간다

원 repository의 exploration guide는 거대한 source tree를 처음부터 순서대로
읽지 않는다. 질문 하나를 정하고 definition, registration, execution, result가
이어지는 실제 path를 따라간다.

### Tool 하나를 읽을 때

1. tool registry에서 model-facing 이름을 찾는다.
2. schema와 description을 읽는다.
3. permission check와 executor를 찾는다.
4. result가 query loop로 돌아가는 경로를 확인한다.
5. UI가 result를 어떻게 projection하는지 본다.

### API 호출을 읽을 때

1. prompt/context builder를 찾는다.
2. model request와 stream parser를 찾는다.
3. tool call 수집과 execution을 찾는다.
4. continuation과 terminal state를 구분한다.
5. session history와 telemetry 기록 위치를 확인한다.

### Agent/Team을 읽을 때

1. agent tool schema와 available type을 확인한다.
2. child session 생성과 permission scope를 확인한다.
3. task ID와 agent/session ID의 관계를 본다.
4. background result가 parent를 깨우는 경로를 찾는다.
5. team message가 명시적으로 routing되는지 확인한다.

## 유용한 source pattern

- `buildTool()`: tool definition factory
- feature gate: source 존재와 runtime 활성화를 구분
- lazy import: startup과 optional subsystem 경계
- Zod schema: model/user 입력 contract
- prompt contribution: model이 실제로 받은 실행 지식
- permission rule: tool 실행 전 정책 경계

```mermaid
flowchart LR
    Q["학습 질문"] --> D["definition"]
    D --> R["registration"]
    R --> X["execution"]
    X --> O["result / error"]
    O --> P["UI projection"]
    O --> E["raw SDK evidence"]
    E --> Q
```

## 실제 source 탐색 예시

```typescript
export function buildTool<D extends AnyToolDef>(def: D): BuiltTool<D> {
  return {
    ...TOOL_DEFAULTS,
    userFacingName: () => def.name,
    ...def,
  } as BuiltTool<D>
}
```

이 짧은 [`buildTool()`][actual-build-tool]에서 멈추면 factory만 이해한 것이다.
다음에는 호출한 개별 tool, tool registry, `checkPermissions()`, `call()`,
`tool_result`가 `queryLoop()`로 돌아가는 경로까지 이어서 읽어야 한다.

## 한 symbol을 끝까지 읽는 과제

`TaskCreateTool` 하나를 선택해 `buildTool()` 호출, feature gate, task storage,
hook, renderer와 raw SDK event를 표로 연결한다. 찾지 못한 연결은 추정해서
채우지 않고 `미관측`으로 남긴다.

## Book SDK에 연결하는 방법

source에서 개념을 찾은 뒤에는 Education Shell의 실제 Claude SDK session으로
돌아온다. 대응 prompt를 실행하고 raw event, normalized event와 OTel trace에서
무엇이 관측됐는지 확인한다. 관측되지 않은 내부 개념은 “source 해석”으로
남기고, SDK evidence가 있는 것처럼 시각화하지 않는다.

## 원문

- [Exploration guide][guide]
- [전체 source tree][source]
- [Architecture guide][architecture]
- [Subsystems guide][subsystems]

[guide]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/docs/exploration-guide.md
[source]: https://github.com/codeaashu/claude-code/tree/6a2590911df240ff5ea56aa355696cfb94d128cb/src
[architecture]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/docs/architecture.md
[subsystems]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/docs/subsystems.md
[actual-build-tool]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/src/Tool.ts#L760-L791
