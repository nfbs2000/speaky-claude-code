# 7장: Task, Agent와 Coordinator

## 세 층을 분리해 읽기

원 repository에는 agent tool, task 관리와 coordinator가 각각 존재한다.

1. **Agent 실행**: 독립 context와 tool pool을 가진 자식을 시작한다.
2. **Task 관리**: 작업 ID, 상태, 의존성과 결과 위치를 추적한다.
3. **Coordinator**: 여러 worker에 일을 나누고 메시지와 완료를 수집한다.

이 세 층을 “swarm”이라는 한 단어로 묶으면 실제 실패 위치를 알기 어렵다. 자식
session이 시작되지 않은 것과 task 상태가 갱신되지 않은 것, worker 결과가
lead에게 전달되지 않은 것은 서로 다른 문제다.

## Team과 사용자 interaction

worker는 주 session과 동일한 사용자가 아니다. user question과 native permission
request는 primary orchestrator가 수집해 사용자에게 제시한다. worker의 모든
partial text를 Chat에 그대로 뿌리는 것은 협업 상태를 보여 주는 방법이 아니다.

사용자에게는 task 시작·대기·완료·실패, 필요한 permission과 최종 결과가
시간순으로 보여야 한다. raw subagent evidence는 archive나 상세 inspector에서
확인할 수 있게 보존한다.

## 관측성의 한계

SDK trace에서 `Agent` tool call이나 task metadata는 볼 수 있어도 “동적 workflow”
전체가 명시적인 graph로 저장되지 않을 수 있다. graph를 만든다면 source event
ID와 해석 규칙을 함께 남겨야 한다. 추론한 team 관계를 raw fact로 표시하지 않는다.

## 원문

- [Task subsystem][tasks]
- [Coordinator subsystem][coordinator]
- [Agent and orchestration tools][agent-tools]
- [`src/tasks/`][task-source]
- [`src/coordinator/`][coordinator-source]

[tasks]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/docs/subsystems.md#task-system
[coordinator]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/docs/subsystems.md#coordinator-multi-agent
[agent-tools]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/docs/tools.md#agent--orchestration-tools
[task-source]: https://github.com/codeaashu/claude-code/tree/6a2590911df240ff5ea56aa355696cfb94d128cb/src/tasks
[coordinator-source]: https://github.com/codeaashu/claude-code/tree/6a2590911df240ff5ea56aa355696cfb94d128cb/src/coordinator
