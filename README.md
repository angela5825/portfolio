# Portfolio

React와 Vite로 만든 포트폴리오 시작 프로젝트입니다. 현재 들어 있는 이름과 프로젝트는 예시이며 자유롭게 바꿀 수 있습니다.

## 실행하기

Node.js와 npm을 설치한 뒤 이 폴더에서 다음 명령어를 실행합니다.

```bash
npm install
npm run dev
```

터미널에 표시되는 주소를 브라우저에서 열면 됩니다. 배포용 파일은 `npm run build`로 만들고, `npm run preview`로 확인할 수 있습니다.

## 내용 수정하기

- `src/data/profile.js`: 이름, 소개, 경력, 이메일과 링크
- `src/data/projects.js`: 프로젝트 내용, 이미지, 링크
- `src/sections/`: 메인 페이지의 각 구역
- `src/styles/`: 색상, 글꼴, 간격 등 디자인
- `public/images/`: 프로필과 프로젝트 이미지
- `public/files/`: 공개할 이력서 등 자료

프로젝트 이미지 경로는 예를 들어 `${import.meta.env.BASE_URL}images/projects/project-one/thumbnail.webp`처럼 작성합니다. 프로필 이미지는 현재 자리 표시 영역이므로, 사진을 추가한 뒤 `src/sections/About.jsx`에서도 해당 영역을 이미지로 교체해 주세요.

## 배포

`npm run build`로 생성되는 `dist/`를 정적 호스팅에 배포할 수 있습니다. GitHub Pages의 프로젝트 저장소 하위 경로를 위해 Vite의 `base`는 상대 경로로 설정되어 있습니다. 상세 페이지는 해시 주소를 사용합니다.
