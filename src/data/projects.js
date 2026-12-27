// 프로젝트를 추가할 때 id는 영문과 하이픈으로 고유하게 지정해 주세요.
export const projects = [
  {
    id: 'saiworld',
    title: 'SAI_WORLD',
    summary: '제한된 자원 환경에서 AI 에이전트의 협력과 의사결정을 관찰하는 실험 플랫폼',
    description: '리더형 특수 에이전트와 실험 참여 구성 기능을 개발하고, 시뮬레이션 규칙과 한국어 출력 품질을 개선했습니다.',
    role: '멀티에이전트 실험 기능 개발 · 시뮬레이션 품질 개선',
    date: '', // 진행 기간을 확인한 뒤 입력해 주세요.
    stack: ['Python', 'FastAPI', 'JavaScript', 'LLM API', 'pytest'],
    image: `${import.meta.env.BASE_URL}images/projects/saiworld/island.png`,
    imageAlt: '식량, 식수, 자원과 AI 에이전트가 연결된 섬 일러스트',
    github: 'https://github.com/moon-light-6/SAI_World',
  },
  {
    id: 'runstop',
    title: 'RunStop',
    summary: '나에게 맞는 러닝 코스를 찾는 서비스',
    description: '거리·경사·주변 시설 등 원하는 조건을 바탕으로 러닝 코스를 추천하고 기록을 확인할 수 있습니다.',
    role: '사용자 흐름 설계 · 프론트 UI/UX',
    team: '5명',
    date: '2026.08 – 2026.09',
    languages: ['TypeScript', 'JavaScript', 'Python', 'SQL'],
    stack: [],
    image: `${import.meta.env.BASE_URL}images/projects/runstop/mockup.png`,
    imageStyle: 'mockup',
    github: 'https://github.com/angela5825/RunStop',
    presentation: `${import.meta.env.BASE_URL}files/runstop-presentation.pdf`,
  },
  {
    id: 'alibi',
    title: 'Alibi',
    summary: '프로젝트 소개를 준비하고 있습니다.',
    role: '추후 입력',
    stack: [],
    image: '',
    detailPending: true,
    github: '',
  },
]

export const moreProjects = []
