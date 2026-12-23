# 브랜치와 릴리스

개인 저장소가 공통으로 따르는 브랜치, PR, 릴리스 방식입니다. 언어와 관계없이 적용합니다.

## 브랜치

| 브랜치          | 역할                                         | 바꾸는 방법                            |
| :-------------- | :------------------------------------------- | :------------------------------------- |
| `develop`       | 기본 브랜치입니다. 모든 작업이 모입니다.     | PR을 squash로 병합합니다.              |
| `main`          | 마지막으로 릴리스한 `develop`의 커밋입니다.  | Release workflow가 fast-forward합니다. |
| `<type>/<주제>` | 작업 브랜치입니다. `develop`에서 시작합니다. | 병합하면 자동으로 삭제됩니다.          |

작업 브랜치의 type은 `feat`, `fix`, `refactor`, `test`, `docs`, `chore` 중 하나입니다. 주제는 영문 소문자와 숫자를 하이픈으로 잇습니다. 예: `feat/session-replay`

`main`으로 PR을 열지 않습니다. 병합 버튼은 새 커밋을 만들어 두 브랜치를 갈라놓기 때문입니다.

## PR과 커밋

- PR 하나에는 결정 하나만 담습니다.
- PR 제목과 본문은 그대로 squash 커밋 메시지가 되므로 영어로 씁니다.
- 제목은 `Feat: Add session replay`처럼 type과 설명을 모두 대문자로 시작합니다. type은 `Feat`, `Fix`, `Refactor`, `Test`, `Docs`, `Chore`, `Task`입니다.
- 소문자 Conventional Commits를 쓰는 저장소는 `conventional` 방식을 고릅니다. 예: `feat(core): add session replay`
- `Co-Authored-By`, `Signed-off-by`, 도구의 생성 표기를 넣지 않습니다.

## 릴리스

1. 배포되는 내용이 바뀌면 PR에 changeset을 함께 넣습니다.
2. `develop`에 병합하면 Version workflow가 `Chore: Version packages` PR을 열거나 갱신합니다.
3. 릴리스할 때 이 PR에서 **Approve workflows to run**을 눌러 검사를 통과시키고 병합한 뒤 Release workflow를 직접 실행합니다.
4. Release workflow가 패키지를 발행하고, `main`을 `develop`까지 옮긴 뒤 태그와 GitHub Release를 만듭니다.

## 다른 저장소에 적용하기

### PR 규칙

아래 파일을 `.github/workflows/policy.yml`로 추가합니다. 규칙은 이 저장소의 코드로 실행되므로 적용하는 저장소에 Node.js나 `package.json`이 없어도 됩니다. `<version>`에는 [릴리스 태그](https://github.com/taeyoon0137/configs/releases)를 적습니다.

```yaml
name: Policy

on:
  pull_request:
    types: [opened, edited, synchronize, reopened]

permissions:
  contents: read

jobs:
  policy:
    uses: taeyoon0137/configs/.github/workflows/policy.yml@<version>
    # with:
    #   style: conventional
```

### GitHub 설정

`develop`과 `main`을 만든 뒤 이 저장소에서 실행합니다. 저장소 이름 뒤에는 통과해야 병합할 수 있는 검사를 적습니다. 다른 저장소에서 호출한 PR 규칙의 검사 이름은 `policy / policy`입니다.

```sh
./scripts/apply_settings.sh taeyoon0137/<repo> check "policy / policy"
```

squash 병합만 허용하고, 병합한 브랜치를 삭제하고, 두 브랜치의 [ruleset](https://github.com/taeyoon0137/configs/tree/develop/.github/rulesets)을 적용합니다. 같은 이름의 ruleset이 있으면 덮어씁니다.

## Node.js가 아닌 프로젝트

| 대상                              | 공유하는 방법                                         |
| :-------------------------------- | :---------------------------------------------------- |
| 브랜치, PR 규칙, GitHub 설정      | 위의 방법을 그대로 씁니다.                            |
| 도구 버전                         | 각 저장소의 `mise.toml`에 고정합니다.                 |
| JavaScript, TypeScript, JSON, CSS | npm 패키지 `@taeyoon0137/configs`를 상속합니다.       |
| 그 밖의 언어의 포매터와 린터      | 그 언어의 도구를 쓰고, 설정 파일을 복사해서 맞춥니다. |

npm 상속은 Node.js 도구에서만 동작합니다. 다른 언어의 설정이 실제로 필요해지면 `configs/<언어>/`에 원본을 추가하고, 쓰는 저장소는 릴리스 태그를 지정해 복사합니다.

```sh
gh api -H "Accept: application/vnd.github.raw" \
  "repos/taeyoon0137/configs/contents/configs/<언어>/<파일>?ref=<version>" > <파일>
```
