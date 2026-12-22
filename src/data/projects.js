// 프로젝트를 추가할 때 id는 영문과 하이픈으로 고유하게 지정해 주세요.
export const projects = [
  {
    id: 'jjaiya',
    title: 'JJAIYA',
    summary: '프로젝트를 한 문장으로 소개해 주세요.',
    role: '담당 역할',
    date: '진행 기간',
    stack: ['기술 스택'],
    image: '', // 예: `${import.meta.env.BASE_URL}images/projects/project-one/thumbnail.webp`
    overview: '프로젝트를 시작한 배경과 해결하려 한 문제를 적어 주세요.',
    contribution: '직접 맡은 일과 해결 과정을 적어 주세요.',
    result: '프로젝트의 결과와 배운 점을 적어 주세요.',
    github: '',
    detailPending: true,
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
