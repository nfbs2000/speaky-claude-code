# 8장: Bridge, Remote와 UI

## Bridge가 하는 일

Bridge는 IDE와 CLI가 별도 process로 존재하면서 selection, edit, diagnostic과
session control을 교환하는 경계다. 원 repository의 bridge 문서는 protocol,
인증, message flow와 feature gate를 나누어 설명한다.

IDE에서 클릭한 정보가 CLI에 전달된다는 사실과, IDE가 agent 실행을 소유한다는
말은 다르다. bridge는 context와 command를 전달하고, 실제 model/tool loop는
runtime session이 소유한다.

## Remote session

remote control도 같은 구분이 필요하다.

- remote session ID는 local UI run ID와 다르다.
- event stream과 user command channel은 수명주기가 다를 수 있다.
- reconnect와 resume는 새 session 생성으로 감추지 않는다.
- authentication secret은 message나 telemetry에 남기지 않는다.

## UI는 projection이다

Ink terminal UI, IDE panel, Electron Chat은 같은 raw event를 서로 다르게 보여
줄 수 있다. projection은 읽기 좋게 만들 책임이 있지만 실행 결과를 변조할
권한은 없다. internal `message.part` JSON을 그대로 사용자에게 쏟지 않으면서도,
assistant text와 tool result, permission, error를 생략하지 않아야 한다.

## 원문

- [Bridge guide][bridge]
- [Architecture UI layer][ui]
- [`src/bridge/`][bridge-source]
- [`src/remote/`][remote-source]
- [`src/components/`][components]

[bridge]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/docs/bridge.md
[ui]: https://github.com/codeaashu/claude-code/blob/6a2590911df240ff5ea56aa355696cfb94d128cb/docs/architecture.md#ui-layer
[bridge-source]: https://github.com/codeaashu/claude-code/tree/6a2590911df240ff5ea56aa355696cfb94d128cb/src/bridge
[remote-source]: https://github.com/codeaashu/claude-code/tree/6a2590911df240ff5ea56aa355696cfb94d128cb/src/remote
[components]: https://github.com/codeaashu/claude-code/tree/6a2590911df240ff5ea56aa355696cfb94d128cb/src/components
