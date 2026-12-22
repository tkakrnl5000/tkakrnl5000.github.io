# Isu

AI로 만든 웹 사이트를 모아 보여 주는 네오 스위스 스타일의 한 페이지 포트폴리오입니다. 대표작, 검색과 필터가 있는 전체 아카이브, 상세 모달(`?site=slug` 주소로 공유), `Y a n g` 키네틱 구간으로 이루어져 있습니다. React, TypeScript, Vite, Tailwind CSS, GSAP, Lenis를 사용합니다.

## 로컬에서 실행하기

Node.js `20.19` 이상의 20 버전 또는 `22.12` 이상이 필요합니다.

```sh
npm install       # 의존성 설치
npm run dev       # 개발 서버
npm run build     # 타입 검사 후 dist/에 빌드
npm run preview   # 빌드 결과 미리 보기
```

접속 주소는 터미널에 표시됩니다.

## 사이트 추가와 수정

[`src/data/projects.ts`](src/data/projects.ts)의 `entries` 배열만 고치면 됩니다. 배열 순서가 화면 번호(01, 02 ...)가 되며, 목차, 아카이브, 카테고리 탭, 개수 표시는 자동으로 갱신됩니다.

```ts
{
  slug: 'my-site',
  title: '내 사이트',
  category: '생산성',
  status: 'live',
  createdAt: '2026.12',
  featured: false,
  thumbnail: 'thumbnails/my-site.jpg', // 없으면 이 줄을 지웁니다
  url: 'https://my-site.example.com',
  summary: '카드에 보이는 한 줄 소개',
  description: '상세 모달에 보이는 설명',
},
```

| 필드 | 필수 | 설명 |
| --- | --- | --- |
| `slug` | 예 | 겹치지 않는 영문 식별자. `?site=slug` 공유 주소에 쓰이므로 공개한 뒤에는 바꾸지 않는 편이 좋습니다. |
| `title` | 예 | 사이트 이름 |
| `category` | 예 | 자유 입력. 새 이름을 쓰면 필터 탭이 하나 늘어납니다. |
| `status` | 예 | `'live'`(Live), `'experiment'`(실험작), `'wip'`(제작 중) |
| `createdAt` | 예 | `'YYYY.MM'` 형식 |
| `featured` | 예 | `true`면 대표작 구간에도 크게 표시됩니다. |
| `thumbnail` | 아니요 | `public/` 기준 경로(앞에 `/` 없이) 또는 `https://` 주소 |
| `url` | 아니요 | 상세 모달의 외부 링크 버튼이 여는 주소. 생략하면 외부 버튼 없이 로컬 아카이브 안내("로컬 아카이브 프로젝트 · 공개 배포 전")가 표시됩니다. |
| `urlLabel` | 아니요 | 외부 링크 버튼의 문구. 생략하면 `'사이트 방문하기 ↗'`이며, GitHub 저장소 링크에는 `'GitHub 저장소 보기 ↗'`를 씁니다. `url`이 없으면 사용하지 않습니다. |
| `summary` | 예 | 목차와 카드의 짧은 소개 |
| `description` | 예 | 상세 모달의 본문 |

검색은 `title`, `summary`, `description`, `category`를 대상으로 합니다.

대표작은 배열 순서대로 나옵니다. 모든 항목이 `featured: false`면 대표작 구간이 사라지므로, `src/data/siteConfig.ts`의 `navigation`과 `src/components/HeroSection.tsx`의 "대표작 보기" 링크도 함께 정리해 주세요.

## 썸네일

- 이미지는 `public/thumbnails/`에 넣고 `thumbnail: 'thumbnails/파일명.jpg'`로 연결합니다.
- 비율은 **3:2**, 권장 크기는 1200×800입니다. 다른 비율은 가운데를 기준으로 잘립니다.
- `thumbnail`을 생략하거나 이미지를 불러오지 못하면, 번호, 이름, 카테고리로 구성한 스위스 타이포그래피 플레이스홀더가 자동으로 표시됩니다.

## 브랜드와 문구

[`src/data/siteConfig.ts`](src/data/siteConfig.ts)에서 수정합니다.

| 항목 | 내용 |
| --- | --- |
| `brand` | 브랜드 이름 |
| `descriptor` | 첫 화면의 소개 문구 |
| `kinetic.letters` | 키네틱 구간의 글자. 4열 배치이므로 **서로 다른 4글자**를 사용합니다. |
| `kinetic.caption` | 키네틱 구간의 설명 |
| `navigation` | 상단 메뉴. `label`은 자유롭게 바꾸고 `id`는 그대로 둡니다. |
| `copyright` | 푸터 문구 |

함께 확인할 곳:

- `kinetic.letters`를 바꾸면 `navigation`의 `Y a n g` 라벨도 맞춰 주세요.
- 브라우저 탭 제목과 검색, 공유용 설명은 [`index.html`](index.html)에 따로 적혀 있습니다.
- 상단의 큰 `isu` 도형은 글꼴이 아니라 `src/components/GeometricMasthead.tsx`의 사각형 좌표로 그립니다. `brand`를 바꿔도 모양은 바뀌지 않습니다.
- 상태 표시 이름은 같은 파일의 `statusLabels`에서 바꿉니다.

## 정적 배포

`npm run build`로 만든 `dist/` 폴더가 배포 대상입니다. 서버 코드와 환경 변수는 필요 없습니다.

| 서비스 | 설정 |
| --- | --- |
| Vercel | Framework Preset `Vite`, Build Command `npm run build`, Output Directory `dist` |
| Cloudflare Pages | Build command `npm run build`, Build output directory `dist` |
| Netlify | Build command `npm run build`, Publish directory `dist` |
| GitHub Pages | `npm run deploy` 실행 시 `dist/` 빌드 후 `gh-pages` 브랜치로 자동 배포 (`https://tkakrnl5000.github.io/`) |

`vite.config.ts`의 `base: './'` 덕분에 `https://계정.github.io/저장소/` 같은 하위 경로에서도 그대로 동작합니다.
