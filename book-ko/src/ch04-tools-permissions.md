# 4장: 도구와 권한

## 도구가 스스로 설명하는 계약

원 repository의 tool 문서는 각 tool이 이름, input schema, permission behavior,
concurrency 성격과 executor를 함께 제공하는 factory pattern을 설명한다.
filesystem, shell, agent, task, web, MCP와 integration tool이 같은 model-facing
contract에 등록된다.

tool description은 단순 UI label이 아니다. 모델이 언제 어떤 입력으로 호출할지
결정하는 실행 지식이다. 모호하거나 중복된 설명은 code가 맞아도 잘못된 호출을
유도할 수 있다.

## Permission은 별도 interaction이다

tool call은 곧 실행 허가가 아니다. permission mode, user/project rule과 현재
요청을 검사해 allow, deny 또는 사용자 질문으로 분기한다. native permission
request는 model text와 분리된 interaction이며, 승인 뒤에는 같은 session stream이
계속되어야 한다.

서브에이전트가 사용자에게 직접 permission을 묻도록 projection을 만들면 primary
orchestrator 경계가 깨진다. worker의 요청은 parent가 수집하고, 사용자 interaction은
primary session이 소유해야 한다.

## 실제 결과를 보존한다

- executor가 실패하면 원래 error와 tool use ID를 유지한다.
- timeout, renderer 부재와 stale state를 성공으로 바꾸지 않는다.
- 사용자 화면은 JSON dump 대신 tool 이름, 입력 요약, 결과와 오류를 시간순으로 보여 준다.
- model에게는 가공된 성공 문장이 아니라 실제 tool result를 반환한다.

## 원문

- [Tools reference][tools]
- [Permission subsystem][permissions]
- [`Tool.ts`][tool]
- [`src/tools/`][implementations]

[tools]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/docs/tools.md
[permissions]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/docs/subsystems.md#permission-system
[tool]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/src/Tool.ts
[implementations]: https://github.com/codeaashu/claude-code/tree/6a2590911df240ff5ea56aa355696cfb94d128cb/src/tools
