# 6장: Skill, Plugin과 MCP

## 서로 다른 확장 경계

원 repository는 Skill, plugin, MCP를 별도 subsystem으로 둔다.

- **Skill**: 모델이 특정 작업을 수행할 때 읽는 절차와 domain 지식
- **Plugin**: command, agent, skill, hook 같은 package 단위 확장
- **MCP**: 별도 process/service가 tool과 resource를 공개하는 protocol

Skill은 실제 side effect를 수행하는 executor가 아니다. MCP server가 있다고
model이 올바른 순서로 도구를 사용한다는 보장도 없다. 실제 tool contract와
이를 운용하는 skill이 함께 있어야 한다.

## 발견과 로딩

모든 skill 본문을 항상 prompt에 넣으면 context가 커지고 지침끼리 충돌한다.
먼저 짧은 metadata로 관련 skill을 선택하고, 실제 작업 시 `SKILL.md`와 필요한
resource만 읽는 2단계 접근이 필요하다.

MCP 역시 연결 설정, transport, discovery와 invocation을 구분한다. server가
연결되지 않았는데 tool name만 UI에 보여 주는 것은 readiness가 아니다.

```mermaid
flowchart TB
    META["짧은 skill metadata"] --> SEL["관련 skill 선택"]
    SEL --> BODY["SKILL.md 본문 로드"]
    BODY --> CTX["현재 model context"]
    MCP["MCP discovery"] --> TOOL["외부 tool contract"]
    TOOL --> CTX
    PLUGIN["Plugin package"] --> META
    PLUGIN --> MCP
```

## 실제 source: Skill은 현재 context에 펼쳐진다

```typescript
export const SkillTool = buildTool({
  name: SKILL_TOOL_NAME,
  description: async ({ skill }) => `Execute skill: ${skill}`,
  prompt: async () => getPrompt(getProjectRoot()),
  toAutoClassifierInput: ({ skill }) => skill ?? '',
})
```

[`SkillTool`][actual-skill]은 skill 이름을 받아 전체 prompt를 현재 실행에
펼친다. 별도 agent session을 spawn하는 `AgentTool`과 비용·격리 의미가 다르다.
스킬이 있다는 사실과 그 스킬이 현재 session에서 발견되고 호출됐다는 사실도
구분해야 한다.

## Book SDK repository에 적용하기

이 강좌의 `.agents/skills`는 Codex와 Mothership이 공유하는 운영 지식의 원전이다.
OpenCode session이 이를 읽을 수 있게 workspace에서 노출하되, 실제 Education
Shell control, Opik 조회와 game 제어는 간단한 tool로 제공한다. Skill은 그 도구를
어떤 순서로 호출하고 결과를 어떻게 검증할지 설명한다.

## 원문

- [Skill subsystem][skills]
- [Plugin subsystem][plugins]
- [MCP subsystem][mcp]
- [`src/skills/`][skill-source]
- [`src/plugins/`][plugin-source]
- [`mcp-server/README.md`][mcp-server]

[skills]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/docs/subsystems.md#skill-system
[plugins]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/docs/subsystems.md#plugin-system
[mcp]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/docs/subsystems.md#mcp-model-context-protocol
[skill-source]: https://github.com/codeaashu/claude-code/tree/6a2590911df240ff5ea56aa355696cfb94d128cb/src/skills
[plugin-source]: https://github.com/codeaashu/claude-code/tree/6a2590911df240ff5ea56aa355696cfb94d128cb/src/plugins
[mcp-server]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/mcp-server/README.md
[actual-skill]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/src/tools/SkillTool/SkillTool.ts#L331-L370
