// RunStop 상세 페이지에 넣을 개인 경험을 정리한 뒤 이 파일을 수정해 주세요.
export const runstopDetail = {
  problem: '목표 거리뿐 아니라 경사와 주변 시설, 야간 환경까지 고려하려면 여러 정보를 따로 찾아 비교해야 합니다.',
  solution: 'RunStop은 러닝 조건을 입력하면 조건에 맞는 코스를 추천하고, 선택한 코스로 달린 뒤 기록까지 확인할 수 있도록 연결합니다.',
  role: '사용자 흐름 설계 · 프론트 UI/UX',
  // 아래 내용은 사실을 확인한 후 직접 채워 주세요. 비어 있으면 준비 중으로 표시됩니다.
  contributions: [
    { category: 'PLANNING', title: '서비스 기획', description: '러닝 코스를 찾고 기록을 확인하는 사용자 흐름을 고민하며 서비스 기획에 참여했습니다.' },
    { category: 'DESIGN', title: '화면 설계', description: 'Figma를 활용해 서비스의 화면과 사용자 경험을 설계했습니다.' },
    { category: 'FRONTEND', title: '프론트엔드 UI/UX', description: '기획한 사용자 경험을 실제 서비스 화면으로 연결하는 프론트엔드 작업에 참여했습니다.' },
  ],
  challenge: '',
  result: '',
  reflection: '',
  screens: [
    { src: 'https://raw.githubusercontent.com/angela5825/RunStop/main/assets/service-screenshot/5.jpg', alt: '러닝 조건 설정 화면', label: '01', title: '원하는 조건 설정', caption: '거리와 경사, 주변 환경을 선택합니다.' },
    { src: 'https://raw.githubusercontent.com/angela5825/RunStop/main/assets/service-screenshot/9.jpg', alt: '추천 코스 비교 화면', label: '02', title: '추천 코스 비교', caption: '코스별 거리와 특징을 살펴봅니다.' },
    { src: 'https://raw.githubusercontent.com/angela5825/RunStop/main/assets/service-screenshot/15.jpg', alt: '러닝 기록 상세 화면', label: '03', title: '러닝 기록 확인', caption: '달린 경로와 결과를 확인합니다.' },
  ],
}
