# 3장: Query Engine과 실행 루프

## 중심 질문

Agent CLI를 이해하려면 “prompt를 API에 보내는가?”보다 “model이 tool을 요청한
뒤 누가 결과를 붙이고 다음 turn을 시작하는가?”를 물어야 한다. 원 repository는
`QueryEngine.ts`와 `query.ts`를 중심으로 이 경로를 탐색하게 한다.

## 실행 경로

1. 현재 system/user context와 tool definition을 조립한다.
2. provider API에 streaming request를 보낸다.
3. text, reasoning, tool input delta를 수집한다.
4. 완성된 tool request를 permission 경계로 전달한다.
5. executor가 반환한 실제 result를 대화에 붙인다.
6. model이 결과를 보고 다음 action 또는 final answer를 선택한다.
7. abort, error, max turn과 정상 완료를 terminal 상태로 구분한다.

여기서 tool result를 UI reducer가 성공 문장으로 바꿔 model에게 제공하면 loop의
판단 근거가 손상된다. 사람이 보는 projection은 읽기 좋게 만들 수 있지만,
agent가 받는 observation은 executor의 실제 결과여야 한다.

## Context와 compaction

대화가 길어지면 모든 message를 무한히 보낼 수 없다. source를 읽을 때는
compaction trigger, summary 생성, cache boundary와 session history가 각각
어디서 관리되는지 추적한다. “compact하라”는 prompt 문구만으로 실제 compaction
event가 관측된다고 생각해서는 안 된다.

## SDK와 비교하기

Claude Agent SDK가 내보내는 assistant, tool use/result, result event는 이 내부
루프의 외부 관측 표면이다. source symbol과 SDK event name은 1:1로 대응하지
않을 수 있다. 강좌에서는 raw SDK event를 먼저 제시하고 source 관점은 해석
자료로 연결한다.

## 원문

- [`QueryEngine.ts`][engine]
- [`query.ts`][query]
- [Architecture의 core pipeline][architecture]
- [Exploration guide의 API call flow][explore]

[engine]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/src/QueryEngine.ts
[query]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/src/query.ts
[architecture]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/docs/architecture.md#core-pipeline
[explore]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/docs/exploration-guide.md#how-does-an-api-call-flow
