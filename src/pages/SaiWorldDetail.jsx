import { ArrowLeft } from 'lucide-react'
import GithubIcon from '../components/GithubIcon.jsx'
import '../styles/saiworld.css'

const flow = [
  ['01', '실험 설정', '연구자가 참여 에이전트와 실험 조건을 선택합니다.'],
  ['02', '행동 결정', '에이전트가 관측과 기억을 바탕으로 행동을 결정합니다.'],
  ['03', '시뮬레이션', '엔진이 턴을 진행하며 행동과 자원 변화를 처리합니다.'],
  ['04', '결과 관찰', '사건과 관측, 실험 결과를 로그와 화면에서 확인합니다.'],
]

const contributions = [
  { number: '01', label: 'EXPERIMENT DESIGN', title: '리더형 에이전트와 참여 구성', text: '다른 주민의 생존도 고려하며 대화와 협력을 제안하는 리더형 에이전트의 목표와 행동 지침을 추가했습니다. 특수 에이전트의 유형과 인원을 선택할 수 있도록 웹 화면, API, 실험 구성 로직을 연결하고 선택 조건을 테스트했습니다.' },
  { number: '02', label: 'OUTPUT QUALITY', title: '한국어 출력 검증과 교정', text: '관찰자에게 보여주는 한국어 요약이 비어 있거나 허용되지 않은 문자가 섞인 경우 교정 호출을 통해 다시 생성하도록 개선했습니다. 에이전트가 이미 결정한 행동은 유지하고 표시 문장만 교정하도록 분리했습니다.' },
  { number: '03', label: 'SIMULATION RULES', title: '맨손 석재 채집 규칙', text: '곡괭이 없이 단독으로 석재 1개를 채집할 수 있도록 엔진을 수정했습니다. 에이전트의 행동 목록과 프롬프트, 관련 테스트에도 같은 규칙을 반영했습니다.' },
]

export default function SaiWorldDetail({ project }) {
  return <article className="sai-detail">
    <div className="sai-cover"><div className="container">
      <a className="sai-back" href="./#project-saiworld"><ArrowLeft size={17} aria-hidden="true" /> 프로젝트 목록</a>
      <header className="sai-hero">
        <div><p className="eyebrow">MULTI-AGENT SIMULATION</p><h1>SAI<br />WORLD<span>.</span></h1><p className="sai-hero-lead">{project.summary}</p></div>
        <div className="sai-hero-info"><p>{project.description}</p><dl><div><dt>ROLE</dt><dd>{project.role}</dd></div><div><dt>STACK</dt><dd>{project.stack.join(' · ')}</dd></div>{project.date && <div><dt>DATE</dt><dd>{project.date}</dd></div>}</dl><a className="sai-github" href={project.github} target="_blank" rel="noreferrer">GitHub <GithubIcon /></a></div>
        <span className="sai-cover-cross" aria-hidden="true">+</span>
      </header>
    </div></div>
    <div className="container sai-body">
      <section className="sai-section"><div className="sai-heading"><p className="eyebrow">01 / OVERVIEW</p><h2>작은 세계에서<br />관찰하는 협력</h2></div><div className="sai-overview"><p className="sai-large">제한된 자원 속에서 에이전트들은 어떻게 판단하고 함께 살아갈까요?</p><p>SAI WORLD는 AI 에이전트의 생존과 상호작용을 관찰하는 멀티에이전트 시뮬레이션 플랫폼입니다. 연구자는 실험 조건을 설정하고, 웹 관찰자 화면에서 에이전트의 행동과 실험 결과를 살펴볼 수 있습니다.</p></div></section>
      <section className="sai-section"><div className="sai-heading"><p className="eyebrow">02 / SYSTEM FLOW</p><h2>실험이 진행되는 흐름</h2><p>프로젝트 전체 구조를 간략하게 정리했습니다.</p></div><ol className="sai-flow">{flow.map(([number, title, text]) => <li key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></li>)}</ol><div className="sai-system"><div><span>OBSERVER</span><strong>웹 화면</strong><small>실험 설정 · 결과 확인</small></div><b aria-hidden="true">↔</b><div><span>SERVER</span><strong>FastAPI</strong><small>실험 실행 · 상태 조회</small></div><b aria-hidden="true">↔</b><div><span>SIMULATION</span><strong>엔진 · 에이전트</strong><small>행동 처리 · 관측 · 기억</small></div><b aria-hidden="true">↔</b><div><span>MODEL & LOG</span><strong>LLM · 실험 로그</strong><small>행동 판단 · 사건 기록</small></div></div></section>
      <section className="sai-section"><div className="sai-heading"><p className="eyebrow">03 / MY CONTRIBUTION</p><h2>내가 맡은 일</h2><p>멀티에이전트 실험 기능을 개발하고 시뮬레이션의 일관성과 출력 품질을 개선했습니다.</p></div><div className="sai-contributions">{contributions.map(item => <article className="sai-contribution" key={item.number}><span className="sai-number">{item.number}</span><div><span className="sai-label">{item.label}</span><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div></section>
      <section className="sai-section sai-feature"><div className="sai-heading"><p className="eyebrow">04 / FEATURE SPOTLIGHT</p><h2>협력을 제안하는<br />리더형 에이전트</h2></div><div className="sai-feature-copy"><p className="sai-large">통제하는 리더가 아닌,<br />함께 생존을 고민하는 주민</p><p>리더형 에이전트는 제한된 정보 안에서 자신의 생존뿐 아니라 다른 주민의 생존도 고려합니다. 다른 에이전트를 강제로 움직이기보다 대화와 협상을 통해 협력을 제안하도록 행동 지침을 구성했습니다.</p><div className="sai-tags"><span>생존</span><span>대화와 협상</span><span>협력 제안</span></div></div></section>
      <section className="sai-section sai-last"><div className="sai-heading"><p className="eyebrow">05 / EXPERIMENT LOG</p><h2>실험 과정의 기록</h2></div><p>실험 설정과 사건, 에이전트 관측, 난수, 요약 등을 로그로 기록했습니다. 이를 통해 실행 과정을 살펴보고 결과를 확인할 수 있습니다.</p><a className="sai-back" href="./#project-saiworld"><ArrowLeft size={17} aria-hidden="true" /> 프로젝트 목록으로 돌아가기</a></section>
    </div>
  </article>
}
