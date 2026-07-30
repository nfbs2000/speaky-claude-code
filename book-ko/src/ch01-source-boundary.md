# 1장: 자료의 성격과 읽기 경계

## 이 repository가 주장하는 것

원 repository의 README는 2026년 3월 npm package의 source map에서 원본
TypeScript source가 노출됐다고 설명한다. repository는 약 1,900개 파일과
512,000줄 이상의 TypeScript를 포함한다고 주장하며, 원형은 `backup` branch에
보존했다고 안내한다.

이 정보는 repository 작성자의 설명이다. Anthropic이 공식 공개한 open-source
release가 아니다. `LICENSE`도 재배포가 허용되지 않는 독점 자료이며 교육·연구
목적으로 게시됐다고 명시한다.

## 이 한국어 가이드의 범위

이 사이트는 다음을 한다.

- 공개 repository의 문서와 directory 구조를 한국어로 안내한다.
- 원문과 source 위치를 고정 commit 링크로 제공한다.
- Book SDK에서 관련 공식 SDK 개념을 비교할 수 있게 관점을 정리한다.

다음은 하지 않는다.

- source code 전체나 긴 block을 한국어 페이지에 복제하지 않는다.
- 현재 Claude Code의 완전한 동작이라고 보증하지 않는다.
- 내부 symbol 하나를 공식 SDK contract로 승격하지 않는다.
- 유출 source의 출처를 사용자나 이 강좌의 독창적 결과로 표현하지 않는다.

## 왜 그래도 읽는가

공식 SDK는 외부에 보장하는 contract를 알려 준다. source snapshot은 제품이
당시 어떤 boundary와 비용을 가졌는지 구체적인 질문을 만들게 해 준다.

예를 들어 Team이나 동적 workflow를 공부할 때 source에서 coordinator나 task
state를 찾을 수 있다. 하지만 SDK raw event에는 그 추상 개념이 그대로 나타나지
않을 수 있다. 이 차이를 확인하는 것이 source 학습의 가치다.

```mermaid
flowchart LR
    S["고정 source snapshot"] --> F["구조에서 확인한 사실"]
    F --> I["해석"]
    O["공식 SDK raw event"] --> C{"교차 검증"}
    F --> C
    C --> R["일치 · 차이 · 미관측"]
```

## 짧은 실제 코드로 경계를 확인한다

```typescript
export type TranscriptMessage = SerializedMessage & {
  parentUuid: UUID | null
  isSidechain: boolean
  agentId?: string
  teamName?: string
  promptId?: string
}
```

[`TranscriptMessage`][actual-transcript]는 이 snapshot이 parent, sidechain,
agent/team과 prompt correlation을 기록한다는 사실을 보여 준다. 그러나 이
타입만으로 특정 팀이 실제 실행됐거나 공식 SDK가 같은 필드를 보장한다고 결론낼
수는 없다. source와 실행 evidence는 서로 다른 증거다.

## 원문

- [Repository README][readme]
- [LICENSE 고지][license]
- [고정 snapshot][snapshot]

[readme]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/README.md
[license]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/LICENSE
[snapshot]: https://github.com/codeaashu/claude-code/tree/6a2590911df240ff5ea56aa355696cfb94d128cb
[actual-transcript]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/src/types/logs.ts#L221-L231
