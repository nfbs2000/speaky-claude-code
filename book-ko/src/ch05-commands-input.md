# 5장: 명령과 사용자 입력

## Command는 Tool과 다르다

Tool은 model이 실행을 요청하는 표면이고, slash command는 사용자가 session과
제품 동작을 제어하는 표면이다. 원 repository는 git, code quality, session,
context, settings, memory, MCP, task, diagnostic, remote command를 별도 registry로
정리한다.

두 체계를 섞으면 모델이 사용자 전용 command를 임의로 실행하거나, 사용자가
tool permission boundary를 우회하는 문제가 생길 수 있다.

## 입력 처리

terminal 입력은 text composer만의 문제가 아니다. autocomplete, slash command,
permission prompt, vim mode, keybinding과 paste가 같은 input stream을 공유한다.
현재 focus와 interaction context가 어떤 action을 받을 수 있는지 명시해야 한다.

Education Shell은 Electron UI이지만 같은 원칙을 가진다. 한글 IME composition
중 매 key마다 거대한 Chat tree를 다시 render하거나 console에 raw event를
기록하면 입력이 느려질 수 있다. input state와 timeline state의 selector 경계를
분리해야 한다.

## 읽을 때 확인할 질문

- command definition과 handler는 어디에서 연결되는가?
- command가 session state를 바꾸는가, 단일 action만 수행하는가?
- hidden/debug command가 production build에도 등록되는가?
- keyboard context 충돌은 어떤 우선순위로 해소되는가?

## 원문

- [Commands reference][commands]
- [`commands.ts`][registry]
- [`src/commands/`][handlers]
- [`src/keybindings/`][keybindings]
- [`src/vim/`][vim]

[commands]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/docs/commands.md
[registry]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/src/commands.ts
[handlers]: https://github.com/codeaashu/claude-code/tree/6a2590911df240ff5ea56aa355696cfb94d128cb/src/commands
[keybindings]: https://github.com/codeaashu/claude-code/tree/6a2590911df240ff5ea56aa355696cfb94d128cb/src/keybindings
[vim]: https://github.com/codeaashu/claude-code/tree/6a2590911df240ff5ea56aa355696cfb94d128cb/src/vim
