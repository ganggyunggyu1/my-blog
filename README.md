# 개발 블로그 (kkk-blog)

강경규의 개발 블로그와 포트폴리오 글을 담은 사이트다.

- 사이트: https://my-blog-ivory-nine.vercel.app
- 글 원본: `src/content/posts`, `src/content/portfolios`. 앞부분에 `draft: true`를 적은 글은 사이트에 나오지 않는다.

## 프로젝트 개요

블로그 글, 포트폴리오 글을 CMS 없이 파일 기반(MDX)으로 관리하려고 만든 개인 기술 블로그다. Notion이나 헤드리스 CMS를 붙이는 대신 `src/content` 아래에 `.mdx` 파일을 커밋하는 방식을 택했고, 빌드 시점에 `fs`로 읽어서 정적 페이지로 뽑아낸다.

포스트 목록 UI도 평범한 카드 리스트 대신 "책장에 책이 꽂혀 있는" 형태(`Bookshelf`)로 만들어서, 글의 태그로 책 색상을, 글자 수로 책 높이를 계산해 보여준다. 글쓰기용 화면(`/editor`)도 별도로 만들어서 프론트매터 폼을 채우면 MDX 파일을 바로 다운로드할 수 있게 했다 — 정적 export 배포라 서버에 파일을 쓸 수 없어서, 편집기는 브라우저에서 완결되고 결과물을 로컬에 받아 직접 `src/content`에 커밋하는 흐름으로 설계했다.

## 주요 기능

- MDX 기반 포스트/포트폴리오 작성 및 상세 페이지 렌더링 (문법 하이라이팅, 목차, 읽기 진행률 표시)
- 글자 수·한글 비율 기반 예상 읽기 시간 자동 계산
- 태그·글자 수 기반으로 책 색상/높이를 계산하는 책장(Bookshelf) 형태의 포스트 목록
- 프론트매터 입력 폼 + Monaco 기반 코드 에디터 + 실시간 미리보기로 구성된 `/editor` MDX 작성 도구 (서버 저장 없이 `.mdx` 파일 다운로드)
- 다크/라이트 테마 토글, 스크롤 애니메이션, 모바일 반응형 헤더(햄버거 메뉴 + 플로팅 테마 버튼)

## 기술 스택

| 영역 | 사용 기술 |
|---|---|
| 프레임워크 | Next.js 15 (App Router, Turbopack), React 19 |
| 언어 | TypeScript 5 |
| 스타일링 | Tailwind CSS v4 |
| 콘텐츠 | MDX (`@next/mdx`, `next-mdx-remote`, `gray-matter`, `remark-gfm`, `rehype-prism-plus`, `rehype-slug`) |
| 상태 관리 | Jotai |
| 서버 상태 | TanStack Query |
| 코드 에디터 | `@monaco-editor/react` |
| 유틸 | `clsx` + `tailwind-merge` (`cn`), `date-fns` |
| 아키텍처 | FSD (Feature-Sliced Design) |

## 아키텍처 / 폴더 구조

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx            # 홈 (Hero + Bookshelf + SocialLinks + BlogSection)
│   ├── posts/               # 포스트 목록/상세
│   ├── portfolio/           # 포트폴리오 목록/상세
│   ├── editor/               # 브라우저 완결형 MDX 작성 도구
│   ├── provider/             # Jotai + TanStack Query + ThemeProvider 조합
│   └── globals.css
├── widgets/
│   └── header/               # 상단 네비게이션 (반응형)
├── features/
│   ├── hero-section/         # 홈 히어로/소개
│   ├── bookshelf/             # 책장형 포스트 목록 (Book, Bookshelf)
│   ├── post-list/, portfolio-list/, recent-posts/
│   ├── blog-section/          # 외부 네이버 블로그 링크 카드
│   ├── social-links/
│   ├── table-of-contents/
│   └── mdx-editor/            # /editor 화면의 실제 구현체 (폼, 코드에디터, 미리보기)
├── entities/
│   ├── post/                  # post.types, fs 기반 post.api (getAllPosts/getPostBySlug)
│   └── portfolio/              # portfolio.types, portfolio.api
├── shared/
│   ├── lib/                    # cn, content-utils(읽기 시간/글자 수 계산)
│   ├── hooks/                  # useScrollAnimation
│   └── ui/                     # theme-toggle, theme-provider, mdx-components, reading-progress, scroll-to-top, typing-animation
└── content/
    ├── posts/*.mdx
    └── portfolios/*.mdx
```

레이어 의존 방향은 `app → widgets → features → entities → shared`를 따르고, 모든 `className` 조합은 `@/shared`의 `cn()`을 통해서 처리한다. import는 `@/*` alias(및 `@/app`, `@/widgets`, `@/features`, `@/entities`, `@/shared` 하위 alias)를 사용한다(`tsconfig.json`).

## 설치 및 실행

```bash
# 의존성 설치
pnpm install

# 개발 서버 실행 (Turbopack)
pnpm dev

# 프로덕션 빌드 (Turbopack, 정적 export)
pnpm build

# 빌드 결과물 서빙
pnpm start

# 린트
pnpm lint
```

`next.config.ts`에 `output: 'export'`가 설정되어 있어 `pnpm build` 결과물은 `out/` 디렉토리에 정적 HTML로 생성된다. 이미지 최적화도 export 모드에서는 동작하지 않아 `images.unoptimized: true`로 꺼둔 상태다.

### 포스트/포트폴리오 작성

1. `/editor` 화면에서 프론트매터를 채우고 본문을 작성한 뒤 다운로드하거나, `src/content/posts/` 또는 `src/content/portfolios/`에 직접 `.mdx` 파일을 추가한다.
2. 포스트 프론트매터 예시:

```mdx
---
title: 포스트 제목
date: 2025-01-20
tags: [React, Next.js]
excerpt: 포스트 요약
---
```

3. 포트폴리오 프론트매터는 `title`, `description`, `date`, `tags` 외에 `period`, `role`, `github`, `demo`, `featured` 필드를 추가로 지원한다(`src/entities/portfolio/model/portfolio.types.ts`).

## 트러블슈팅

### Tailwind `@import` 순서 때문에 빌드가 깨짐

`globals.css`에서 Google Fonts `@import`를 Tailwind `@import` 아래에 둔 상태였는데, CSS 스펙상 `@import`는 파일 맨 위에 몰려 있어야 해서 빌드 에러가 났다. Google Fonts import를 Tailwind import보다 위로 옮기고, 없던 404 페이지(`src/app/not-found.tsx`)도 같이 추가해서 정리했다(커밋 `b042c1b`). 지금 `src/app/globals.css:1-3`도 폰트 import 두 줄이 Tailwind import보다 먼저 오는 순서를 유지하고 있다.

### 외부 블로그 리스트에서 React key 중복 경고

`BlogSection`에서 네이버 블로그 카드를 여러 개 추가했는데 각 항목의 `key`를 `blog.name`(전부 `"Naver Blog"`로 동일)으로 쓰고 있어서 리스트를 늘리자마자 key 중복 경고가 떴다. unique한 `blog.url`을 key로 바꿔서 해결했다(`src/features/blog-section/BlogSection.tsx:63`, 커밋 `3d61728`).

### 타이핑 애니메이션에서 줄바꿈이 무시됨

히어로 섹션의 `TypingAnimation`이 텍스트의 개행 문자를 렌더링하지 못하고 한 줄로 붙어 나왔다. `span`에는 `white-space` 기본값이 `normal`이라 `\n`이 무시되기 때문인데, `whitespace-pre-line` 클래스를 추가해서 줄바꿈이 그대로 표시되도록 고쳤다(`src/shared/ui/typing-animation/TypingAnimation.tsx:27`, 커밋 `c038fe6`).

### 책장 마지막 줄 책들의 툴팁이 화면 밖으로 잘림

`Book` 컴포넌트의 호버 툴팁이 항상 `left-full`(요소 오른쪽)에 뜨도록 고정돼 있어서, 책장 뒤쪽(오른쪽 끝)에 꽂힌 책의 툴팁이 뷰포트를 벗어나 잘렸다. 인덱스 기준으로 앞쪽 5권은 오른쪽에, 그 이후는 왼쪽에 띄우도록 `isRightSide` 분기를 추가했다(`src/features/bookshelf/Book.tsx:50`, `166`, 커밋 `db31159`).

### 포스트 읽기 시간/글자 수 계산 로직 중복

`getAllPosts`와 `getPostBySlug` 두 곳에 읽기 시간·글자 수 계산 로직이 그대로 복사돼 있었다. 영문은 단어 수, 한글은 글자 수 기준으로 따로 가중치를 두는 계산이라 로직이 바뀌면 두 곳을 다 고쳐야 하는 상태였는데, `calculateReadingTime`/`calculateContentLength`로 `src/shared/lib/content-utils.ts`에 뽑아내고 두 함수에서 재사용하도록 정리했다. 동시에 `getPostBySlug`의 `catch` 블록이 에러를 그냥 삼키고 있어서, 개발 환경에서만 `console.error`로 남기도록 방어 로직을 추가했다(`src/entities/post/api/post.api.ts:63`, 커밋 `87bb5c7`).

### Vercel 배포 시 의존성 버전 불일치

`next`, `@next/mdx`, `eslint-config-next`가 `15.5.6`으로 고정돼 있던 상태에서 Vercel 빌드가 실패해 `15.5.19`로 올렸고(커밋 `a748ac3`), 뒤이어 `next-mdx-remote`도 `^5.0.0`에서 `^6.0.0`으로 올리면서 전이 의존성(`unist-util-visit`, `unist-util-remove` 등) 버전을 맞췄다(커밋 `8393905`). 둘 다 로컬에서는 문제가 없었지만 Vercel의 빌드 환경에서만 드러난 문제였다.

## 알려진 제약사항

- `next.config.ts`에 `output: 'export'`가 설정돼 있어 완전한 정적 사이트로 빌드된다. Next.js의 서버 전용 기능(API Route, ISR, 동적 이미지 최적화)은 이 프로젝트에서 쓸 수 없다.
- `/editor`는 파일시스템에 직접 쓰지 않고 `.mdx` 파일 다운로드까지만 처리한다. 실제로 콘텐츠에 반영하려면 다운로드한 파일을 `src/content/posts/` 또는 `src/content/portfolios/`에 수동으로 넣고 커밋해야 한다.
- 프로젝트가 현재 유지보수 중단 상태라 의존성(Next.js, MDX 관련 패키지 등)이 최신 버전으로 갱신되지 않는다.
