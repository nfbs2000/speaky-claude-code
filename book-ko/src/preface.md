# 이 가이드를 읽는 법

이 사이트는 `codeaashu/claude-code`가 공개한 Claude Code source snapshot과
그 repository의 문서를 따라 읽기 위한 한국어 탐색 지도다. Anthropic의 공식
문서나 공식 SDK 명세가 아니며, 원본 repository 역시 이 자료를 유출된 독점
source라고 명시한다.

따라서 여기서는 source를 새 한국어 저작물인 것처럼 복제하지 않는다. 구조를
설명하고, 원저자가 만든 문서와 고정 commit의 실제 파일로 되돌아갈 수 있는
링크를 제공한다. 원문의 관점과 현재 공식 제품의 동작이 항상 같다고 가정하지
않는다.

## 세 가지 읽기 층

1. **공식 계약**: Anthropic 공식 문서와 Claude Agent SDK가 보장하는 API
2. **관측 증거**: Education Shell이 실제 SDK session에서 저장한 raw event
3. **소스 관점**: 이 snapshot에서 읽을 수 있는 실행 구조와 구현 선택

세 층이 일치하면 구현 이해가 깊어진다. 서로 다르면 “어느 시점의 어떤 경계가
다른가”를 학습할 수 있다. source를 봤다는 이유만으로 SDK에서 관측되지 않은
내부 개념을 event에 존재한다고 주장해서는 안 된다.

## 기준 snapshot

- Upstream: [`codeaashu/claude-code`][upstream]
- 기준 commit: [`6a259091`][commit]
- Fork: [`nfbs2000/speaky-claude-code`][fork]

[upstream]: https://github.com/codeaashu/claude-code
[commit]: https://github.com/codeaashu/claude-code/tree/6a2590911df240ff5ea56aa355696cfb94d128cb
[fork]: https://github.com/nfbs2000/speaky-claude-code
