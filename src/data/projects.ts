import type { IndexedProject, Project } from '../types/project';

/**
 * 사이트를 추가하거나 수정하려면 이 목록만 고치면 됩니다.
 * 배열 순서가 곧 화면의 번호(01, 02 ...)입니다.
 */
const entries: Project[] = [
  {
    slug: 'table-club',
    title: 'TABLE CLUB',
    category: '보드게임',
    status: 'live',
    createdAt: '2026.10',
    featured: true,
    thumbnail: 'thumbnails/table-club.png',
    url: 'https://table-club.onrender.com',
    summary: 'SCOUT, 아줄, 하나비, 콰르토, RA + Traders, 미드나잇 체임버 6종을 하나로 묶은 온라인 보드게임 플랫폼',
    description:
      '여섯 가지 보드게임의 규칙 엔진과 React 화면, Socket.IO 실시간 서버를 단일 플랫폼으로 통합했습니다. iframe 없이 각 게임을 네이티브 라우트로 바로 실행하며 공유 닉네임, 전적, 리플레이를 지원합니다.',
  },
  {
    slug: 'touchline-football',
    title: 'TOUCHLINE · 친구와 축구 리그',
    category: '스포츠·시뮬레이션',
    status: 'live',
    createdAt: '2026.11',
    featured: true,
    thumbnail: 'thumbnails/touchline-football.png',
    url: 'https://touchline-football-lt60.onrender.com',
    summary: '3인 온라인 선수 경매와 5대5 AI 축구 감독전, 6인 비동기 클럽 시즌을 즐기는 웹 축구 매니저',
    description:
      'TypeScript와 Canvas 2D 엔진, Node 단일 서버로 구현한 온라인 축구 감독 게임입니다. 친구들과 선수 경매로 스쿼드를 꾸리고 전술, 훈련, 이적과 전체 경기 리플레이까지 브라우저에서 바로 진행할 수 있습니다.',
  },
  {
    slug: 'railcrew3',
    title: 'RAILCREW 3',
    category: '협동 웹게임',
    status: 'live',
    createdAt: '2026.10',
    featured: false,
    thumbnail: 'thumbnails/railcrew3.jpg',
    url: 'https://railcrew3.onrender.com',
    summary: 'TypeScript 권위 서버와 3대3 AI 대결 모드를 갖춘 3인 모바일 웹 협동 철도 건설 게임',
    description:
      '실시간 권위 서버 위에서 세 명이 역할을 나눠 자원을 캐고 선로를 깔며 열차를 이끄는 협동 철도 웹게임입니다. 독자적인 규칙과 그래픽으로 구성했으며 3인 협동 대 3 AI 대결 모드를 지원합니다.',
  },
  {
    slug: 'hanabi-three',
    title: '하나비 · 세 사람이 만드는 불꽃',
    category: '보드게임',
    status: 'live',
    createdAt: '2026.10',
    featured: false,
    thumbnail: 'thumbnails/hanabi-three.png',
    url: 'https://hanabi-three.onrender.com',
    summary: '외부 이미지 없이 순수 CSS와 문자 기호로 구현한 한국어 3인 전용 온라인 협동 카드게임',
    description:
      '서로의 패만 보며 제한된 힌트로 불꽃을 완성하는 3인 전용 온라인 하나비 웹 구현입니다. React와 Socket.IO를 단일 Render 서비스로 묶어 링크만으로 친구들과 바로 합류할 수 있습니다.',
  },
  {
    slug: 'azul-web',
    title: '아줄 · 세 사람의 타일 공방',
    category: '보드게임',
    status: 'live',
    createdAt: '2026.10',
    featured: false,
    thumbnail: 'thumbnails/azul-web.png',
    url: 'https://azul-web-three.onrender.com',
    summary: '독자적인 CSS 도자기 문양으로 완성한 한국어 3인 전용 온라인 아줄 타일 공방',
    description:
      '공방 진열판에서 타일을 골라 벽면을 채워 나가는 3인 전용 온라인 아줄 기본판 웹 게임입니다. 실시간 멀티플레이와 직관적인 모바일 배치를 지원해 브라우저에서 가볍게 한 판을 즐길 수 있습니다.',
  },
  {
    slug: 'scout-web',
    title: 'SCOUT · 세 사람의 무대',
    category: '보드게임',
    status: 'live',
    createdAt: '2026.10',
    featured: false,
    thumbnail: 'thumbnails/scout-web.png',
    url: 'https://scout-web-tkakrnl5000.onrender.com',
    summary: '방 코드와 초대 링크로 세 명이 바로 모여 즐기는 한국어 3인 전용 SCOUT 온라인 멀티플레이',
    description:
      '손패 순서를 바꾸지 않은 채 카드를 뒤집고 스카우트하며 무대를 장악하는 3인 전용 온라인 카드게임입니다. 원작 에셋 없이 독자 디자인과 Express, Socket.IO 실시간 서버로 제작했습니다.',
  },
  {
    slug: 'quarto-online',
    title: 'QUARTO · 둘 사이의 한 수',
    category: '보드게임',
    status: 'live',
    createdAt: '2026.10',
    featured: false,
    thumbnail: 'thumbnails/quarto-online.png',
    url: 'https://quarto-online-hoch.onrender.com',
    summary: '상대방이 놓을 말을 직접 골라 건네는 한국어 온라인 2인용 콰르토 전략 보드게임',
    description:
      '네 가지 속성을 조합해 한 줄을 완성하는 2인용 추상 전략 게임 Quarto를 실시간 웹으로 구현했습니다. 선명한 말 구분과 단일 프로세스 매칭으로 두 사람이 바로 대국을 시작할 수 있습니다.',
  },
  {
    slug: 'ra-traders',
    title: 'RA + Traders · 친구들의 경매',
    category: '보드게임',
    status: 'live',
    createdAt: '2026.10',
    featured: false,
    thumbnail: 'thumbnails/ra-traders.png',
    url: 'https://ra-traders.onrender.com',
    summary: '2~5인이 초대 링크로 모여 실시간 입찰을 겨루는 RA 및 Traders 온라인 경매 보드게임',
    description:
      '고전 경매 보드게임 RA와 Traders 규칙을 친구끼리 브라우저에서 즐길 수 있게 구현한 웹 게임입니다. 독자적인 CSS 타일 아이콘과 모바일 친화적인 입찰 인터페이스를 갖췄습니다.',
  },
  {
    slug: 'paw-brawl',
    title: 'PAW BRAWL',
    category: '3D 웹게임',
    status: 'experiment',
    createdAt: '2026.12',
    featured: false,
    thumbnail: 'thumbnails/paw-brawl.png',
    url: 'https://github.com/tkakrnl5000/paw-brawl',
    urlLabel: 'GitHub 저장소 보기 ↗',
    summary: 'Three.js와 Rapier 물리 엔진으로 제작한 스트릿웨어 동물 캐릭터 3D 물리 난투 웹게임',
    description:
      '파티 애니멀즈에서 영감을 받아 제작한 3D 물리 액션 난투 웹게임입니다. 개성 있는 스트릿웨어 동물 캐릭터 6종, 이치반 링을 비롯한 아레나 맵 5종, 3가지 경기 모드를 브라우저에서 구동합니다.',
  },
  {
    slug: 't1-sanctum',
    title: 'T1 SANCTUM',
    category: '인터랙티브 웹',
    status: 'experiment',
    createdAt: '2026.11',
    featured: false,
    thumbnail: 'thumbnails/t1-sanctum.png',
    summary: '리그 오브 레전드 T1의 2013~2024년 역사를 시대별 인게임 HUD 테마로 구현한 디지털 전시관',
    description:
      '시즌 3 클래식부터 헥스텍, 섀도우 리빌드, 불멸 프레스티지까지 네 시대의 UI 미학을 웹 페이지 테마 엔진으로 옮겼습니다. 시대 비교 슬라이더, 선수 레이더 차트, 경기 골드 그래프, 웹 오디오 신스를 담았습니다.',
  },
  {
    slug: 'tall-order',
    title: 'TALL ORDER (톨 오더)',
    category: '협동 웹게임',
    status: 'wip',
    createdAt: '2026.11',
    featured: false,
    thumbnail: 'thumbnails/tall-order.jpg',
    summary: '꼬마 도둑 4명이 거대한 트렌치코트 한 벌에 들어가 3m 억만장자 행세를 하는 물리 협동 잠입 게임',
    description:
      '1960년대 스파이 무드의 2~4인 물리 협동 잠입 코미디 기획 및 웹 3D 코어 그레이박스 프로토타입입니다. 부위별 협동 조작, 모노클 의심 게이지, 의심 100% 도달 시 코트 폭발 후 맨몸 추격전(Scatter Mode)을 설계했습니다.',
  },
  {
    slug: 'zaapworld',
    title: 'ZAAPworld · Aether Sanctuary',
    category: '3D 웹게임',
    status: 'experiment',
    createdAt: '2026.11',
    featured: false,
    thumbnail: 'thumbnails/zaapworld.jpg',
    url: 'https://github.com/tkakrnl5000/zaapworld',
    urlLabel: 'GitHub 저장소 보기 ↗',
    summary: 'PlayCanvas, Blender GLB 에셋, 15Hz WebSocket 서버로 구축한 모바일 우선 3인 3D 오픈필드 협동 게임',
    description:
      '초원과 호수, 고대 유적 성소를 탐험하며 크리스털을 모으는 3인 실시간 협동 3D 웹 프로젝트입니다. 클라이언트 예측과 15Hz 권위 스냅샷 동기화, 모바일 멀티터치 HUD를 함께 구현했습니다.',
  },
];

export const projects: IndexedProject[] = entries.map((project, position) => ({
  ...project,
  index: String(position + 1).padStart(2, '0'),
}));

export const featuredProjects = projects.filter((project) => project.featured);

/** 등록된 프로젝트에서 자동으로 추려 낸 카테고리 목록 */
export const categories = [...new Set(projects.map((project) => project.category))];
