import { ArrowLeft, CircleCheckBig, Footprints, MapPin, MessageSquareExclamationPoint, SlidersHorizontal, Route, SquareArrowUpRightExit } from 'lucide-react'
import { runstopDetail } from '../data/runstop.js'
import GithubIcon from '../components/GithubIcon.jsx'

const flow = [
  { icon: SlidersHorizontal, title: '조건 설정', text: '거리와 러닝 환경을 선택' },
  { icon: Route, title: '코스 비교', text: '추천받은 코스의 특징 확인' },
  { icon: Footprints, title: '러닝 시작', text: '선택한 코스를 따라 달리기' },
  { icon: MapPin, title: '기록 확인', text: '러닝 결과와 경로 확인' },
]

export default function RunStopDetail({ project }) {
  const { contributions, challenge, result, reflection, screens } = runstopDetail
  return <article className="runstop-detail">
    <div className="runstop-cover"><div className="container runstop-detail-inner">
      <a className="runstop-back" href="./#projects"><ArrowLeft size={16} aria-hidden="true" /> 프로젝트 목록</a>

      <header className="runstop-hero">
        <div className="runstop-hero-copy">
          {/* <p className="eyebrow">MAIN PROJECT 02</p> */}
          <h1>RunStop</h1>
          <p className="runstop-lead">나에게 맞는 러닝 코스를 찾는 서비스</p>
          <p className="runstop-hero-description">{project.description}</p>
          <dl className="runstop-meta">
            <div><dt>역할</dt><dd>{runstopDetail.role}</dd></div>
            <div><dt>팀 구성</dt><dd>{project.team}</dd></div>
          </dl>
          <div className="runstop-hero-links">
            <a className="runstop-github" href={project.github} target="_blank" rel="noreferrer">GitHub <GithubIcon /></a>
            {project.presentation && <a className="runstop-github" href={project.presentation} target="_blank" rel="noreferrer">참고 자료 <SquareArrowUpRightExit size={16} aria-hidden="true" /></a>}
          </div>
        </div>
        <div className="runstop-hero-art"><img src={project.image} alt="RunStop 앱 홈 화면 목업" /></div>
      </header>
    </div></div>

    <div className="container">
      <section className="runstop-section">
        <div className="runstop-heading"><p className="eyebrow">01</p><h2>프로젝트 소개</h2><h3>달리기 전, 나에게 맞는 코스를 고르는 일부터</h3></div>
        <div className="runstop-overview">
          <div><h3 className="runstop-overview-title"><MessageSquareExclamationPoint size={30} aria-hidden="true" />어디로 달려야 할까?</h3><p>{runstopDetail.problem}</p></div>
          <div><h3 className="runstop-overview-title"><CircleCheckBig size={30} aria-hidden="true" />조건에 맞는 코스를 한눈에</h3><p>{runstopDetail.solution}</p></div>
        </div>
      </section>

      <section className="runstop-section">
        <div className="runstop-heading"><p className="eyebrow">02</p><h2>서비스 이용 흐름</h2><h3>조건을 고르는 순간부터 러닝을 마친 후까지</h3></div>
        <ol className="runstop-flow">{flow.map(({ icon: Icon, title, text }, index) => <li key={title}><span className="runstop-flow-number">0{index + 1}</span><Icon size={24} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <section className="runstop-section">
        <div className="runstop-heading"><p className="eyebrow">03</p><h2>주요 화면</h2><h3>실제 앱 화면으로 살펴보는 서비스 흐름</h3></div>
        <div className="runstop-screen-grid">{screens.map((screen) => <figure key={screen.label}><div className="runstop-screen-image"><img src={screen.src} alt={screen.alt} loading="lazy" /></div><figcaption><span>{screen.label}</span><h3>{screen.title}</h3><p>{screen.caption}</p></figcaption></figure>)}</div>
      </section>

      <section className="runstop-section">
        <div className="runstop-heading"><p className="eyebrow">04</p><h2>시스템 아키텍처</h2><h3>코스 추천을 위한 서비스 구성과 데이터 흐름</h3></div>
        <p className="architecture-scroll-hint">← 좌우로 밀어서 전체 구조 보기 →</p>
        <div className="runstop-architecture">
          <svg className="architecture-diagram" viewBox="0 0 1100 1280" role="img" aria-labelledby="architecture-title architecture-desc">
            <title id="architecture-title">RunStop 시스템 아키텍처</title>
            <desc id="architecture-desc">모바일 앱이 Route 53으로 DNS를 조회하고 Caddy를 통해 Node.js API에 요청합니다. API는 PostgreSQL과 FastAPI 워커에 연결되고, 워커는 외부 공간 데이터와 추천 모델을 사용합니다.</desc>
            <defs><marker id="architecture-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#53664d" /></marker></defs>
            <rect className="arch-server" x="275" y="245" width="800" height="1005" rx="20" />
            <text className="arch-group" x="675" y="282">AWS EC2 · 운영 서버</text>
            <rect className="arch-compose" x="300" y="305" width="750" height="620" rx="16" />
            <text className="arch-group arch-group-small" x="675" y="340">Docker Compose</text>
            <g className="arch-lines" fill="none" stroke="#789a69" strokeWidth="3" markerEnd="url(#architecture-arrow)">
              <path d="M 145 110 V 245" strokeDasharray="7 6" />
              <path d="M 210 110 V 130 Q 210 145 225 145 H 505 Q 520 145 520 160 V 370" />
              <path d="M 520 450 V 530" strokeDasharray="7 6" />
              <path d="M 460 630 V 755" strokeDasharray="7 6" />
              <path d="M 580 630 V 650 Q 580 665 595 665 H 835 Q 850 665 850 680 V 755" strokeDasharray="7 6" />
              <path d="M 795 850 V 895 Q 795 910 780 910 H 690 Q 675 910 675 925 V 1050" />
              <path d="M 905 850 V 1050" strokeDasharray="7 6" />
            </g>
            <g className="arch-node arch-client"><rect x="35" y="25" width="300" height="85" rx="16" /><text x="185" y="60"><tspan x="185">모바일 앱</tspan><tspan className="arch-subtitle" x="185" dy="25">React Native · Expo</tspan></text></g>
            <g className="arch-node"><rect x="35" y="245" width="220" height="85" rx="16" /><text x="145" y="280"><tspan x="145">Route 53</tspan><tspan className="arch-subtitle" x="145" dy="25">DNS · 도메인 관리</tspan></text></g>
            <g className="arch-node"><rect x="380" y="370" width="280" height="80" rx="16" /><text x="520" y="402"><tspan x="520">Caddy</tspan><tspan className="arch-subtitle" x="520" dy="25">HTTPS · 리버스 프록시</tspan></text></g>
            <g className="arch-node arch-service"><rect x="350" y="530" width="340" height="100" rx="16" /><text x="520" y="565"><tspan x="520">Node.js Backend</tspan><tspan className="arch-subtitle" x="520" dy="25">Express API 서버</tspan><tspan className="arch-detail" x="520" dy="23">인증 · 서비스 로직 · 데이터 관리</tspan></text></g>
            <g className="arch-node arch-data"><rect x="325" y="755" width="270" height="95" rx="16" /><text x="460" y="788"><tspan x="460">PostgreSQL</tspan><tspan className="arch-detail" x="460" dy="24">사용자 · 러닝 기록</tspan><tspan className="arch-detail" x="460" dy="22">지리 정보 (GIS)</tspan></text></g>
            <g className="arch-node arch-service"><rect x="700" y="755" width="300" height="95" rx="16" /><text x="850" y="788"><tspan x="850">FastAPI Worker</tspan><tspan className="arch-detail" x="850" dy="24">경로 생성 · 환경 분석</tspan><tspan className="arch-detail" x="850" dy="22">AI 추천 모델</tspan></text></g>
            <g className="arch-node arch-data"><rect x="525" y="1050" width="300" height="140" rx="16" /><text x="675" y="1084"><tspan x="675">외부 공간 데이터</tspan><tspan className="arch-detail" x="675" dy="27">OSM · DEM</tspan><tspan className="arch-detail" x="675" dy="23">공원 · 하천 · 시설 데이터</tspan><tspan className="arch-detail" x="675" dy="23">기타 GeoJSON · CSV</tspan></text></g>
            <g className="arch-node arch-model"><rect x="855" y="1050" width="165" height="100" rx="16" /><text x="937.5" y="1088"><tspan x="937.5">model.pkl</tspan><tspan className="arch-subtitle" x="937.5" dy="25">추천 모델</tspan></text></g>
            <g className="arch-label"><rect x="65" y="165" width="160" height="36" rx="18" /><text x="145" y="189">DNS 조회</text></g>
            <g className="arch-label"><rect x="428" y="205" width="185" height="36" rx="18" /><text x="520" y="229">HTTPS API 요청</text></g>
            <g className="arch-label"><rect x="457" y="472" width="126" height="36" rx="18" /><text x="520" y="496">내부 HTTP</text></g>
            <g className="arch-label"><rect x="423" y="685" width="74" height="36" rx="18" /><text x="460" y="709">SQL</text></g>
            <g className="arch-label"><rect x="787" y="685" width="126" height="36" rx="18" /><text x="850" y="709">내부 HTTP</text></g>
            <g className="arch-label"><rect x="595" y="965" width="160" height="36" rx="18" /><text x="675" y="989">다운로드 · 처리</text></g>
            <g className="arch-label"><rect x="847" y="965" width="180" height="36" rx="18" /><text x="937" y="989">모델 로드 · 추론</text></g>
          </svg>
        </div>
      </section>

      <section className="runstop-section">
        <div className="runstop-heading"><p className="eyebrow">05</p><h2>나의 역할</h2><h3>사용자의 흐름을 고민하고 화면으로 연결합니다.</h3></div>
        <div className="runstop-contributions">{contributions.map((item, index) => <div className="runstop-contribution" key={item.category}><span className="runstop-contribution-number">0{index + 1}</span><div><span className="runstop-contribution-category">{item.category}</span><h3>{item.title}</h3></div><p>{item.description}</p></div>)}</div>
      </section>

      <section className="runstop-section">
        <div className="runstop-heading"><p className="eyebrow">06</p><h2>고민과 해결</h2><h3>작업하며 마주한 문제와 해결 과정</h3></div>
        <div className="runstop-role-card"><p>{challenge || '직접 겪은 문제와 해결 과정은 정리 후 추가할 예정입니다.'}</p></div>
      </section>

      <section className="runstop-section runstop-last">
        <div className="runstop-heading"><p className="eyebrow">07</p><h2>결과와 배운 점</h2><h3>프로젝트를 통해 만든 것과 앞으로의 방향</h3></div>
        <div className="runstop-notes">
          <div><span>구현 결과</span><h3>조건 설정부터 러닝 기록까지</h3><p>{result || '원하는 조건으로 코스를 추천받고, 선택한 코스로 달린 뒤 기록을 확인할 수 있는 흐름을 구현했습니다.'}</p></div>
          <div><span>배운 점과 개선 방향</span><h3>다음 단계로</h3><p>{reflection || '프로젝트를 통해 배운 점과 개선하고 싶은 부분은 정리 후 추가할 예정입니다.'}</p></div>
        </div>
        <a className="runstop-back" href="./#projects"><ArrowLeft size={16} aria-hidden="true" /> 프로젝트 목록으로 돌아가기</a>
      </section>
    </div>
  </article>
}
