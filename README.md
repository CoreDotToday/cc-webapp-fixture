# 코어닷 클라우드 웹 앱 견본

[코어닷 클라우드(cloud.core.today)](https://cloud.core.today)에서 Git 저장소를 Next.js 웹 앱으로 배포할 때 쓰는 최소 견본입니다. 배포 · 환경 변수 · 서버 액션 · 스트리밍이 실제 주소에서 제대로 동작하는지 확인합니다. 웹 앱 사용법은 [웹 앱 안내 문서](https://cloud.core.today/docs/web-apps)에 있습니다.

## 확인용 경로

| 경로 | 하는 일 |
|---|---|
| `/` | 첫 화면 — 이 견본과 배포 흐름 소개 |
| `/ssr` | 요청마다 서버에서 그린 화면. 본문에 `SSR OK`, 지금 시각, `NEXT_PUBLIC_VALUE` |
| `/api/hello` | `{ ok, greeting, publicValue, node, at }` — `GREETING`(실행 시)과 `NEXT_PUBLIC_VALUE`(빌드 시) |
| `/api/slow?ms=N` | N 밀리초(최대 5000) 뒤에 `{ ok, ms, pid }` 로 답한다. 동시 요청 확인용 |
| `/api/stream?seconds=N` | 1초에 한 줄씩 N초(최대 900) 동안 보내고 마지막에 `done` |
| `/action` | 입력값을 되돌려 주는 서버 액션 폼(`/action?echo=<값>` 으로 이동). 앱이 받은 `HOST:` · `XFH:` 를 보여 준다 |

## 환경 변수

| 이름 | 정해지는 때 | 설명 |
|---|---|---|
| `GREETING` | 실행 시 | 설정만 바꿔 다시 배포해도 반영된다 |
| `NEXT_PUBLIC_VALUE` | 빌드 시 | 빌드 결과에 박히므로 바꾸면 다시 빌드해야 한다 |
| `CC_PUBLIC_URL` · `CC_COMMIT_SHA` · `CC_DEPLOY_ID` | 플랫폼 | 코어닷 클라우드가 넣어 주는 값(공개 주소 · 커밋 · 배포 식별자) |

## 브랜치

- `main` — 위 경로가 모두 있는 기본 견본
- `broken-start` — 시작하자마자 일부러 멈춘다. 자동 되돌리기 확인용

## 테스트와의 약속

cloud-core-today 의 실환경 테스트(`LIVE=webapp`, `WEBAPP_OWN_FIXTURE=1`)가 이 견본을 씁니다. 화면을 고칠 때 다음은 그대로 둡니다.

- `/ssr` 본문의 `SSR OK`
- `/api/*` 응답의 JSON 모양과 `export const dynamic = 'force-dynamic'`
- `/action` 의 서버 액션 폼과 `ECHO:` · `HOST:` · `XFH:` 줄(한 줄이 한 문자열, 같은 대문자 표식을 다른 곳에 쓰지 않는다)
- 첫 화면 HTML 이 `/_next/static/…` 파일을 가리킬 것

로컬 실행: `npm install && npm run dev`
