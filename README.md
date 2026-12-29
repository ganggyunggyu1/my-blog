# 개발 블로그 (kkk-blog)

강경규가 만든 것과 만들면서 알게 된 것을 모은 개발 블로그예요. 글은 저장소 안의 MDX 파일이고, 빌드하면 HTML 파일이 돼요.

- 사이트: https://my-blog-ivory-nine.vercel.app
- 글 원본: [`src/content/posts`](src/content/posts), [`src/content/portfolios`](src/content/portfolios)

## 화면

**첫 화면** · ‘키워드 하나’, ‘시트 한 장’처럼 넣을 것을 고르면 무엇이 이어서 일어나는지 계단 모양으로 보여 줘요.

![왼쪽에서 넣을 것을 고르고 오른쪽 계단에서 글, 댓글, 답글이 이어지는 첫 화면](shots/home.png)

**글 화면** · 넓은 화면에서는 목차가 왼쪽에 남아 지금 읽는 소제목을 표시해요.

![메모리를 줄인 이야기를 담은 글. 왼쪽에 목차, 본문에 언어 이름과 복사 단추가 있는 코드 상자](shots/post.png)

| 휴대폰 첫 화면 | 휴대폰 글 화면 |
| --- | --- |
| ![좁은 화면에서 넣을 것 네 가지를 두 칸으로 놓고 계단을 아래로 쌓은 첫 화면](shots/phone-home.png) | ![좁은 화면에서 목차를 접고 본문을 한 단으로 보여 주는 글 화면](shots/phone-post.png) |

## 할 수 있는 일

- **넣을 것 고르기** — 첫 화면에서 네 가지 가운데 하나를 누르거나 화살표 키로 골라요. 움직임 줄이기를 켠 기기에서는 계단이 움직이지 않아요.
- **찾기** — 글 목록은 화면, 서버, AI 같은 갈래로, ‘만든 것’ 목록은 자동화, 현장, 게임 같은 갈래로 거르고 검색어로 더 좁혀요. 결과가 없으면 ‘전체 보기’ 단추가 나와요.
- **만든 것 훑기** — 목록에서 ‘무엇을 넣으면 무엇이 나오는지’를 먼저 읽고, 상세 화면에서 기간, 한 일, 기술을 봐요.
- **읽기** — 목차, 읽는 데 걸리는 시간, 코드 색 입히기와 복사 단추, 눌러서 키우는 그림, 다음 글 링크가 있어요.
- **밝은 화면과 어두운 화면** — 처음에는 밝은 화면이고 위의 단추로 바꿔요.
- **없는 주소** — 들어온 주소를 그대로 보여 주고, 첫 화면과 만든 것, 글로 가는 링크를 둬요.
- **글 쓰기** — `/editor`에서 제목과 태그, 본문을 적고 `.mdx` 파일로 내려받아요. 서버가 없어 파일을 바로 저장할 수 없으니, 받은 파일을 `src/content`에 넣고 커밋해요.

## 기술을 고른 까닭

| 쓴 것 | 고른 까닭 |
| --- | --- |
| Next.js 15 (App Router, Turbopack), React 19, TypeScript | `output: 'export'`로 주소마다 HTML 파일을 만들어요. 서버를 띄우지 않고 파일만 올리면 돼요. |
| MDX 파일, `gray-matter`, `next-mdx-remote` | Notion이나 헤드리스 CMS를 붙이지 않고 글과 코드를 한 저장소에서 관리해요. 본문 안에 흐름 그림, 설명 달린 그림, 영상 부품을 넣을 수 있어요. |
| `remark-gfm` | 표를 쓸 수 있어요. 물결표 하나는 취소선으로 바꾸지 않게 해 둬서 `2025.08 ~ 2026.01` 같은 기간이 그대로 보여요. |
| `rehype-slug`, `rehype-prism-plus` | 소제목에 주소를 붙여 목차를 만들고 코드에 색을 입혀요. 빌드할 때 끝나는 일이에요. |
| Tailwind CSS v4, 화면별 CSS | 첫 화면, 목록, 글, 태블릿, 휴대폰 모양을 파일로 나눠 적어요. |
| `next-themes` | 고른 밝기를 화면 전체에 입혀요. |
| `next/font/local` | IBM Plex Sans KR과 D2Coding 글꼴 파일을 저장소에 두고 사이트에서 함께 내려줘요. |

## 글이 화면에 나오기까지

```mermaid
flowchart TD
    A["src/content/posts의 MDX 파일"] --> B["gray-matter로 앞부분과 본문 나누기"]
    B --> C{"draft: true인가요?"}
    C -->|예| D["목록, 주소, 사이트맵에서 빼기"]
    C -->|아니요| E["next build"]
    E --> F["목록 화면의 HTML 파일 만들기"]
    E --> G["next-mdx-remote로 본문 바꾸기"]
    G --> H["표, 소제목 주소, 목차, 코드 색을 넣은<br/>글 화면의 HTML 파일 만들기"]
    F --> I["Vercel 주소에서 열기"]
    H --> I
    I --> J["목록에서 갈래와 검색어로 거르기"]
```

## 만들면서 막힌 곳

### 목록의 긴 제목이 그림 밑으로 들어갔어요

‘만든 것’ 목록은 넣는 것과 나오는 것을 큰 글씨 두 줄로 쓰고 오른쪽에 그림을 둬요. 뒷줄이 긴 항목은 넓은 화면에서도 글자 끝이 그림 밑으로 들어갔어요. 뒷줄에 `white-space: nowrap`이 걸려 있어서 자리가 모자라도 한 줄로 뻗은 게 원인이었어요. 821px부터는 줄바꿈을 풀고, 칸을 `minmax(0, 1fr)`로 잡아 남은 너비를 넘지 않게 하고, `text-wrap: balance`로 나뉜 줄의 길이를 비슷하게 맞췄어요. 지금은 900, 1100, 1280, 1440px 너비로 열어 봐도 제목과 그림이 겹치지 않아요.

### 문장 속 링크가 있는 줄만 간격이 벌어졌어요

링크를 손가락으로 누르기 쉽게 높이를 44px로 키웠더니, 본문에서 링크가 든 줄만 위아래가 벌어졌어요. 이 규칙은 `a:only-child`에 걸려 있었어요. 링크 혼자 있는 줄만 고를 것 같지만, 이 선택자는 글자는 빼고 요소만 세요. 그래서 문장 가운데에 링크가 하나뿐이어도 걸려서 44px짜리 상자가 됐어요. 링크를 글자 흐름에 그대로 두고 위아래 안쪽 여백(`padding-block: .6em`)만 주도록 고쳤어요. 글자처럼 흐르는 요소의 위아래 여백은 줄 높이를 바꾸지 않아서, 줄 간격은 고르게 돌아오고 누를 수 있는 자리는 넓게 남았어요.

## 켜는 법

Node.js와 pnpm이 필요해요.

```bash
pnpm install
pnpm dev                              # 개발 서버
pnpm build                            # out/ 폴더에 HTML 파일 만들기
npx serve out                         # 빌드한 결과 열어 보기
node --test tests/export.test.mjs     # 빌드한 뒤에 실행
pnpm lint
```

`tests/export.test.mjs`는 빌드한 결과를 읽어 글마다 파일, 사이트맵, 목록 링크가 맞는지와 큰 제목이 하나인지 확인해요.

정적 파일로 내보내기 때문에 API Route, ISR, 이미지 최적화처럼 서버가 필요한 기능은 쓰지 않아요. 그래서 `next.config.ts`에서 이미지 최적화를 꺼 뒀어요.

글은 `/editor`에서 내려받거나 `src/content/posts`에 `.mdx` 파일을 직접 만들어 써요.

```mdx
---
title: 글 제목
date: 2026-12-29
kind: 화면
tags: [React, Next.js]
excerpt: 글 요약
---
```

`kind`는 화면, 서버, AI, 하드웨어, 알고리즘 가운데 하나예요. 적지 않으면 ‘화면’이 되고, 편집기에는 이 칸이 없어 직접 적어요. `draft: true`를 더하면 그 글은 사이트에 나오지 않아요.

‘만든 것’ 글은 `src/content/portfolios`에 넣어요. `title`, `description`, `date`, `tags`에 더해 `period`, `role`, `github`, `demo`를 쓰고, 목록에 보이는 두 줄과 그림, 순서, 갈래는 `input`, `output`, `cover`, `order`, `kind`로 정해요. 필드는 [`portfolio.types.ts`](src/entities/portfolio/model/portfolio.types.ts)에 있어요.

## 코드가 있는 곳

```
src/
├── app/                  # 주소별 화면, 사이트맵, 화면별 CSS, 글꼴
├── widgets/
│   ├── header/           # 위쪽 메뉴
│   └── article/          # 글과 만든 것의 상세 화면
├── features/
│   ├── stair/            # 첫 화면의 계단과 대표 작업
│   ├── post-list/        # 글 목록
│   ├── portfolio-list/   # 만든 것 목록
│   ├── table-of-contents/
│   ├── social-links/     # 아래쪽 링크
│   └── mdx-editor/       # /editor
├── entities/
│   ├── post/             # 글 파일 읽기
│   └── portfolio/        # 만든 것 파일 읽기, 목록 그림
├── shared/
│   ├── lib/              # className 합치기, 읽는 시간 계산
│   └── ui/               # 갈래와 검색, MDX 부품, 밝기 바꾸기
└── content/              # posts, portfolios
tests/                    # 빌드 결과 확인
```

Feature-Sliced Design을 따라 `app → widgets → features → entities → shared` 방향으로 가져다 써요. 경로는 `@/` 별칭으로 적어요.
