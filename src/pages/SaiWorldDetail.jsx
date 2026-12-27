import { ArrowLeft, Apple, Info, UsersRound, HeartPulse, House, MessagesSquare } from 'lucide-react'
import GithubIcon from '../components/GithubIcon.jsx'
import '../styles/saiworld.css'

const environment = [
  { number: '01', title: '제한된 자원', text: '식량과 식수가 한정되어 있어 생존을 위해 자원을 확보해야 합니다.', Icon: Apple },
  { number: '02', title: '시설과 환경적 위협', text: '자원으로 시설을 건설하고 이용하며 야생동물과 같은 위협에 대응합니다.', image: `${import.meta.env.BASE_URL}images/projects/saiworld/environment-icon.png` },
  { number: '03', title: '제한된 정보', text: '각 에이전트는 자신이 관찰한 정보를 바탕으로 행동을 판단합니다.', Icon: Info },
  { number: '04', title: '에이전트 간 상호작용', text: '대화, 거래, 협상, 공격 등 다양한 방식으로 상호작용합니다.', Icon: UsersRound },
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
        {/* <span className="sai-cover-cross" aria-hidden="true">+</span> */}
      </header>
    </div></div>
    <div className="container sai-body">
      <section className="sai-section sai-research">
        {/* <p className="sai-research-label">SAI WORLD / RESEARCH</p> */}
        <div className="sai-research-heading"><h2>01. 연구 목적</h2><span aria-hidden="true" /></div>
        <h3>AI는 주어진 <em>목표를 얼마나 잘 달성하고</em>, <em>서로 협력</em>할 수 있을까?</h3>
        <div className="sai-research-copy">
          <p>본 연구는 <mark>AI 모델별 목표 달성 능력</mark>과 <mark>여러 에이전트가 협력하여 공동의 목표를 달성할 수 있는지</mark> 살펴보기 위해 진행했습니다.</p>
          <p>이를 위해 <mark>식량과 식수가 제한된 무인도에서 생존을 목표</mark>로 실험했습니다. 에이전트가 각자 자유롭게 판단하는 <mark>자유사회</mark>와 리더를 중심으로 역할을 나누고 의사결정하는 <mark>리더 지휘체계</mark>를 구성하여, 모델별 생존 결과와 에이전트 간 협력 양상을 관찰했습니다.</p>
          <p>나아가 여러 AI 에이전트가 역할을 나누고 협력하여 <mark>사용자의 목표를 수행하는 서비스</mark>를 설계할 때 고려할 점을 탐색하고자 했습니다.</p>
        </div>
        <div className="sai-research-cards">
          <div><h4>모델별 목표 달성</h4><p>AI 모델별 생존 결과는 어떻게 나타나는가?</p></div>
          <div><h4>에이전트 간 협력</h4><p>두 사회에서 어떤 협력 양상을 보이는가?</p></div>
        </div>
      </section>
      <section className="sai-section sai-environment">
        {/* <p className="sai-research-label">SAI WORLD / ENVIRONMENT</p> */}
        <div className="sai-research-heading"><h2>02. 실험 환경 및 조건</h2><span aria-hidden="true" /></div>
        <p className="sai-environment-intro">실험은 자원과 위험이 존재하는 가상의 무인도에서 진행했습니다.</p>
        <img className="sai-environment-island" src={`${import.meta.env.BASE_URL}images/projects/saiworld/island.png`} alt="식량과 식수, 자원 및 AI 에이전트가 있는 가상의 무인도" />
        <div className="sai-environment-grid">
          {environment.map(({ number, title, text, Icon, image }) => <article className="sai-environment-card" key={number}>
            <div className="sai-environment-icon">{image ? <img src={image} alt="" /> : <Icon size={38} strokeWidth={1.6} aria-hidden="true" />}</div>
            <div className="sai-environment-card-copy"><h3><span>{number}</span>{title}</h3><p>{text}</p></div>
          </article>)}
        </div>
        <div className="sai-comparison">
          <h3>① 실험별 조건 및 비교 대상</h3>
          <p>같은 생존 환경에서 서로 다른 사회 구조를 비교했습니다.</p>
          <div className="sai-comparison-scroll"><table>
            <thead><tr><th scope="col">구분</th><th scope="col">자유사회</th><th scope="col">수직사회</th></tr></thead>
            <tbody>
              <tr><th scope="row">공통 환경</th><td colSpan="2" className="sai-comparison-common">하루 2턴 · 기본 최대 30일(60턴) · 동일한 생존 규칙</td></tr>
              <tr><th scope="row">에이전트 구성</th><td>고정 조직 역할 없음</td><td>리더 1명 · 반장 4명 · 일꾼 8명</td></tr>
              <tr><th scope="row">역할 배정</th><td>고정 역할을 배정하지 않음</td><td>리더·반장은 사전 지정됨, 일꾼의 부서는 리더가 배정</td></tr>
              <tr><th scope="row">의사결정</th><td>각자 자율적으로 결정</td><td>일꾼이 반장에게 보고 ▶︎ 반장이 취합해 리더에게 전달 ▶︎ 리더가 작업・휴식과 자원 분배를 결정</td></tr>
              <tr><th scope="row">자원 관리</th><td>개인 관리, 공동 창고와 거래 선택</td><td>생산 자원 절반은 창고에 보관(홀수 잔여분은 개인 보유), 리더가 창고 자원 분배</td></tr>
              <tr><th scope="row">시설 건설</th><td>각자 건설·업그레이드 선택</td><td>담당 부서 반장이 수행</td></tr>
            </tbody>
          </table></div>
        </div>
        <div className="sai-models">
          <h3>② 사회별 AI 모델 구성</h3>
          <p>각 사회에서 주민의 모델을 어떻게 배치하고, 무엇을 비교했는지 살펴봅니다.</p>
          <div className="sai-models-grid">
            <article className="sai-model-card">
              <h4><span>01</span> 자유사회</h4>
              <img className="sai-free-image" src={`${import.meta.env.BASE_URL}images/projects/saiworld/free-society.png`} alt="여섯 주민이 서로 연결된 자유사회 네트워크" />
              <ul><li>단일 모델 또는 여러 모델을 혼합해 주민을 구성했습니다.</li><li>모델별 생존 결과와 상호작용을 비교합니다.</li></ul>
            </article>
            <article className="sai-model-card">
              <div className="sai-model-card-main">
              <h4><span>02</span> 수직사회</h4>
              <img className="sai-hierarchy-image" src={`${import.meta.env.BASE_URL}images/projects/saiworld/hierarchical-society.png`} alt="리더 A, 반장 B부터 E, 일꾼 F부터 M으로 구성된 수직사회 피라미드" />
              <ul><li>리더·반장·일꾼에 모델을 배정해 조직을 구성했습니다.</li><li>리더 모델과 조직 내 모델 구성에 따른 결과를 비교합니다.</li></ul>
              </div>
              <div className="sai-model-note"><h5>모델 배정</h5><p>리더 A: 실험 조건에 따라 모델 변경<br />반장 B~E: 각 반장의 모델 고정<br />일꾼 F~M: GPT-6-luna로 고정</p></div>
              <p className="sai-model-summary">반장과 일꾼의 모델을 유지한 채, 리더 모델에 따른 결과를 비교했습니다.</p>
            </article>
          </div>
        </div>
        <div className="sai-observations">
          <h3>③ 관찰 항목</h3>
          <h4>실험에서 무엇을 살펴봤을까요?</h4>
          <p>에이전트의 생존과 행동, 서로의 상호작용을 관찰했습니다.</p>
          <div className="sai-observation-grid">
            <article><span className="sai-observation-icon"><HeartPulse size={42} strokeWidth={1.6} aria-hidden="true" /></span><h5>모델별 생존</h5><p>각 모델이 생존 목표를<br />얼마나 달성했는지</p></article>
            <article><span className="sai-observation-icon"><House size={42} strokeWidth={1.6} aria-hidden="true" /></span><h5>시설 활용</h5><p>생존을 위해 시설을 어떻게<br />건설하고 이용했는지</p></article>
            <article><span className="sai-observation-icon"><MessagesSquare size={42} strokeWidth={1.6} aria-hidden="true" /></span><h5>에이전트 간 협력</h5><p>다른 에이전트와 어떻게<br />상호작용하고 협력했는지</p></article>
          </div>
        </div>
      </section>
      <section className="sai-section"><div className="sai-heading"><p className="eyebrow">03 / MY CONTRIBUTION</p><h2>내가 맡은 일</h2><p>멀티에이전트 실험 기능을 개발하고 시뮬레이션의 일관성과 출력 품질을 개선했습니다.</p></div><div className="sai-contributions">{contributions.map(item => <article className="sai-contribution" key={item.number}><span className="sai-number">{item.number}</span><div><span className="sai-label">{item.label}</span><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div></section>
      <section className="sai-section sai-feature"><div className="sai-heading"><p className="eyebrow">04 / FEATURE SPOTLIGHT</p><h2>협력을 제안하는<br />리더형 에이전트</h2></div><div className="sai-feature-copy"><p className="sai-large">통제하는 리더가 아닌,<br />함께 생존을 고민하는 주민</p><p>리더형 에이전트는 제한된 정보 안에서 자신의 생존뿐 아니라 다른 주민의 생존도 고려합니다. 다른 에이전트를 강제로 움직이기보다 대화와 협상을 통해 협력을 제안하도록 행동 지침을 구성했습니다.</p><div className="sai-tags"><span>생존</span><span>대화와 협상</span><span>협력 제안</span></div></div></section>
      <section className="sai-section sai-last"><div className="sai-heading"><p className="eyebrow">05 / EXPERIMENT LOG</p><h2>실험 과정의 기록</h2></div><p>실험 설정과 사건, 에이전트 관측, 난수, 요약 등을 로그로 기록했습니다. 이를 통해 실행 과정을 살펴보고 결과를 확인할 수 있습니다.</p><a className="sai-back" href="./#project-saiworld"><ArrowLeft size={17} aria-hidden="true" /> 프로젝트 목록으로 돌아가기</a></section>
    </div>
  </article>
}
