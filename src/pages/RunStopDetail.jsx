import { ArrowLeft, Footprints, MapPin, SlidersHorizontal, Route } from 'lucide-react'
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
          <a className="runstop-github" href={project.github} target="_blank" rel="noreferrer">GitHub <GithubIcon /></a>
        </div>
        <div className="runstop-hero-art"><img src={project.image} alt="RunStop 앱 홈 화면 목업" /></div>
      </header>
    </div></div>

    <div className="container">
      <section className="runstop-section">
        <div className="runstop-heading"><p className="eyebrow">01</p><h2>프로젝트 소개</h2><h3>달리기 전, 나에게 맞는 코스를 고르는 일부터</h3></div>
        <div className="runstop-overview">
          <div><span>문제</span><h3>어디로 달려야 할까?</h3><p>{runstopDetail.problem}</p></div>
          <div><span>해결</span><h3>조건에 맞는 코스를 한눈에</h3><p>{runstopDetail.solution}</p></div>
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
        <div className="runstop-heading"><p className="eyebrow">04</p><h2>나의 역할</h2><h3>사용자의 흐름을 고민하고 화면으로 연결합니다.</h3></div>
        <div className="runstop-contributions">{contributions.map((item, index) => <div className="runstop-contribution" key={item.category}><span className="runstop-contribution-number">0{index + 1}</span><div><span className="runstop-contribution-category">{item.category}</span><h3>{item.title}</h3></div><p>{item.description}</p></div>)}</div>
      </section>

      <section className="runstop-section">
        <div className="runstop-heading"><p className="eyebrow">05</p><h2>고민과 해결</h2><h3>작업하며 마주한 문제와 해결 과정</h3></div>
        <div className="runstop-role-card"><p>{challenge || '직접 겪은 문제와 해결 과정은 정리 후 추가할 예정입니다.'}</p></div>
      </section>

      <section className="runstop-section runstop-last">
        <div className="runstop-heading"><p className="eyebrow">06</p><h2>결과와 배운 점</h2><h3>프로젝트를 통해 만든 것과 앞으로의 방향</h3></div>
        <div className="runstop-notes">
          <div><span>구현 결과</span><h3>조건 설정부터 러닝 기록까지</h3><p>{result || '원하는 조건으로 코스를 추천받고, 선택한 코스로 달린 뒤 기록을 확인할 수 있는 흐름을 구현했습니다.'}</p></div>
          <div><span>배운 점과 개선 방향</span><h3>다음 단계로</h3><p>{reflection || '프로젝트를 통해 배운 점과 개선하고 싶은 부분은 정리 후 추가할 예정입니다.'}</p></div>
        </div>
        <a className="runstop-back" href="./#projects"><ArrowLeft size={16} aria-hidden="true" /> 프로젝트 목록으로 돌아가기</a>
      </section>
    </div>
  </article>
}
