# eslint-config-taeyoon에서 옮기기

[eslint-config-taeyoon](https://github.com/taeyoon0137/eslint-config-taeyoon)은 보관되었습니다. ESLint와 Prettier가 하던 일은 이제 Biome이 맡습니다.

## 설정 대응표

| 이전                                 | 이후                                                |
| :----------------------------------- | :-------------------------------------------------- |
| `eslint-config-taeyoon`, `/base`     | `@taeyoon0137/configs/biome`                        |
| `eslint-config-taeyoon/react`        | `@taeyoon0137/configs/biome`, `/biome/react`        |
| `eslint-config-taeyoon/react-native` | `@taeyoon0137/configs/biome`, `/biome/react-native` |
| `eslint-config-taeyoon/prettier`     | `@taeyoon0137/configs/biome`                        |

## 옮기는 순서

1. `eslint`, `prettier`, `eslint-config-taeyoon`과 각 설정 파일을 지웁니다.

2. 새 패키지를 설치합니다.

   ```sh
   pnpm add -D @taeyoon0137/configs @biomejs/biome
   ```

3. 위 표를 보고 `biome.json`을 만듭니다. 프로젝트에 `.gitignore`가 있어야 합니다.

   ```json
   {
     "extends": ["@taeyoon0137/configs/biome", "@taeyoon0137/configs/biome/react"]
   }
   ```

4. `biome check --write`로 전체 파일을 한 번 정리하고 별도 커밋으로 남깁니다.

## 달라지는 점

- `@/features/auth`처럼 깊은 `@/` 경로를 상대 경로보다 앞에 둡니다. 이전에는 상대 경로 뒤로 밀렸습니다.
- `node:path`를 `fs`보다 앞에 둡니다.
- 라이선스 헤더와 `### 이름` 문서 주석을 검사하려면 `@taeyoon0137/configs/biome/comments`를 추가합니다.
