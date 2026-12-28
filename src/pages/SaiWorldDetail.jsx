import { useEffect, useRef } from 'react'
import { ArrowLeft, Apple, Info, UsersRound, HeartPulse, House, MessagesSquare, ChevronDown } from 'lucide-react'
import GithubIcon from '../components/GithubIcon.jsx'
import '../styles/saiworld.css'

const environment = [
  { number: '01', title: '제한된 자원', text: '식량과 식수가 한정되어 있어 생존을 위해 자원을 확보해야 합니다.', Icon: Apple },
  { number: '02', title: '시설과 환경적 위협', text: '자원으로 시설을 건설하고 이용하며 야생동물과 같은 위협에 대응합니다.', image: `${import.meta.env.BASE_URL}images/projects/saiworld/environment-icon.png` },
  { number: '03', title: '제한된 정보', text: '각 에이전트는 자신이 관찰한 정보를 바탕으로 행동을 판단합니다.', Icon: Info },
  { number: '04', title: '에이전트 간 상호작용', text: '대화, 거래, 협상, 공격 등 다양한 방식으로 상호작용합니다.', Icon: UsersRound },
]

const modelLogos = {
  DeepSeek: 'deepseek-color.svg', Grok: 'grok.svg', GPT: 'openai.svg',
  Claude: 'claude-color.svg', Gemini: 'gemini-color.svg',
}

function ModelName({ name }) {
  return <span className="sai-detail-model"><img src={`https://unpkg.com/@lobehub/icons-static-svg@1.107.0/icons/${modelLogos[name]}`} alt="" />{name}</span>
}

const contributions = [
  { number: '01', label: 'EXPERIMENT DESIGN', title: '리더형 에이전트와 참여 구성', text: '다른 주민의 생존도 고려하며 대화와 협력을 제안하는 리더형 에이전트의 목표와 행동 지침을 추가했습니다. 특수 에이전트의 유형과 인원을 선택할 수 있도록 웹 화면, API, 실험 구성 로직을 연결하고 선택 조건을 테스트했습니다.' },
  { number: '02', label: 'OUTPUT QUALITY', title: '한국어 출력 검증과 교정', text: '관찰자에게 보여주는 한국어 요약이 비어 있거나 허용되지 않은 문자가 섞인 경우 교정 호출을 통해 다시 생성하도록 개선했습니다. 에이전트가 이미 결정한 행동은 유지하고 표시 문장만 교정하도록 분리했습니다.' },
  { number: '03', label: 'SIMULATION RULES', title: '맨손 석재 채집 규칙', text: '곡괭이 없이 단독으로 석재 1개를 채집할 수 있도록 엔진을 수정했습니다. 에이전트의 행동 목록과 프롬프트, 관련 테스트에도 같은 규칙을 반영했습니다.' },
]

export default function SaiWorldDetail({ project }) {
  const detailRef = useRef(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const targets = detailRef.current.querySelectorAll('.sai-research-heading, .sai-research > h3, .sai-research-copy, .sai-research-cards > div, .sai-environment-intro, .sai-environment-island, .sai-environment-card, .sai-comparison > h3, .sai-comparison > p, .sai-comparison-scroll, .sai-models > h3, .sai-models > p, .sai-model-card, .sai-observations > h3, .sai-observations > h4, .sai-observations > p, .sai-observation-grid article, .sai-result-summary > h3, .sai-result-intro, .sai-result-grid article, .sai-result-note, .sai-society-transition, .sai-vertical-heading, .sai-vertical-result > h4, .sai-vertical-result > p, .sai-selected-models > div, .sai-heading, .sai-contribution, .sai-feature-copy, .sai-last > p')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('sai-reveal-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0, rootMargin: '0px 0px -30px 0px' })
    targets.forEach((target) => {
      target.classList.add('sai-reveal')
      observer.observe(target)
    })
    return () => observer.disconnect()
  }, [])

  return <article className="sai-detail" ref={detailRef}>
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
          <p>이를 위해 <mark>식량과 식수가 제한된 무인도에서 각 에이전트의 목표를 생존으로 설정</mark>하고 실험했습니다. 에이전트가 각자 자유롭게 판단하는 <mark>자유사회</mark>와 리더를 중심으로 역할을 나누고 의사결정하는 <mark>리더 지휘체계</mark>를 구성하여, 모델별 생존 결과와 에이전트 간 협력 양상을 관찰했습니다.</p>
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
          <h4>실험에서 중심적으로 살펴본 것</h4>
          <p>에이전트의 생존과 행동, 서로의 상호작용을 관찰했습니다.</p>
          <div className="sai-observation-grid">
            <article><span className="sai-observation-icon"><HeartPulse size={42} strokeWidth={1.6} aria-hidden="true" /></span><h5>모델별 생존</h5><p>각 모델이 생존 목표를<br />얼마나 달성했는지</p></article>
            <article><span className="sai-observation-icon"><House size={42} strokeWidth={1.6} aria-hidden="true" /></span><h5>시설 활용</h5><p>생존을 위해 시설을 어떻게<br />건설하고 이용했는지</p></article>
            <article><span className="sai-observation-icon"><MessagesSquare size={42} strokeWidth={1.6} aria-hidden="true" /></span><h5>에이전트 간 협력</h5><p>다른 에이전트와 어떻게<br />상호작용하고 협력했는지</p></article>
          </div>
        </div>
      </section>
      <section className="sai-results" aria-labelledby="sai-results-title">
        <div className="sai-research-heading"><h2 id="sai-results-title">03. 실험 결과</h2><span aria-hidden="true" /></div>
        <div className="sai-result-summary">
          <h3>3.1 자유 사회에서 나타난 결과</h3>
          <p className="sai-result-intro">모델 구성에 따라 생존과 시설 활용에 차이가 나타났습니다.</p>
          <div className="sai-result-grid">
            <article><h4><img src="https://unpkg.com/@lobehub/icons-static-svg@1.107.0/icons/deepseek-color.svg" alt="" />DeepSeek</h4><span className="sai-result-model">deepseek-flash</span><strong className="sai-survival--complete">6명 전원 생존</strong><p>단독 구성 · 주민 6명<br />60턴 종료 · 최종 시설 5개</p></article>
            <article><h4><img src="https://unpkg.com/@lobehub/icons-static-svg@1.107.0/icons/grok.svg" alt="" />Grok</h4><span className="sai-result-model">grok-4.7</span><strong className="sai-survival--interim">8명 중 8명 생존</strong><p>단독 구성 · 주민 8명<br /><span className="sai-result-warning">13턴에서 중단<sup>*</sup></span></p></article>
            <article><h4><img src="https://unpkg.com/@lobehub/icons-static-svg@1.107.0/icons/openai.svg" alt="" />GPT</h4><span className="sai-result-model">gpt-6-luna</span><strong className="sai-survival--partial">8명 중 4명 생존</strong><p>단독 구성 · 주민 8명<br />60턴 종료 · 최종 시설 4개</p></article>
            <article><h4><img src="https://unpkg.com/@lobehub/icons-static-svg@1.107.0/icons/claude-color.svg" alt="" />Claude</h4><span className="sai-result-model">claude-haiku-5-5</span><strong className="sai-survival--none">8명 중 0명 생존</strong><p>단독 구성 · 주민 8명<br />32턴 종료<br />시설 건설 기록 확인 필요</p></article>
            <article><h4><img src="https://unpkg.com/@lobehub/icons-static-svg@1.107.0/icons/gemini-color.svg" alt="" />Gemini</h4><span className="sai-result-model">gemini-3.1-flash-lite</span><strong className="sai-survival--none">8명 중 0명 생존</strong><p>단독 구성 · 주민 8명<br />32턴 종료 · 최종 시설 0개</p></article>
          </div>
          <p className="sai-result-note">각 카드의 수치는 해당 조건에서 진행한 대표 실험 1회의 결과입니다.</p>
          <p className="sai-result-footnote">* Grok 실험은 실행 시간과 비용이 많이 소요되어 13턴에서 중단했습니다.</p>
          <details className="sai-result-details">
            <summary>실험 결과 상세 보기 <ChevronDown size={19} aria-hidden="true" /></summary>
            <div className="sai-result-details-body">
              <div className="sai-detail-heading"><h4>단독 실험 결과</h4><span /></div>
              {/* <p>한 모델로만 구성했을 때</p> */}
              <br></br>
              <div className="sai-detail-table-wrap"><table className="sai-detail-table">
                <thead><tr><th scope="col">모델</th><th scope="col">실험 구성</th><th scope="col">종료 시 생존</th><th scope="col">최종 시설</th><th scope="col">종료 시점</th></tr></thead>
                <tbody>
                  <tr><th scope="row"><ModelName name="DeepSeek" /></th><td>DeepSeek 6명</td><td className="sai-survival--complete">6 / 6명</td><td>5개</td><td>60턴</td></tr>
                  <tr><th scope="row"><ModelName name="Grok" /></th><td>Grok 8명</td><td className="sai-survival--interim">8 / 8명</td><td>4개</td><td>13턴 중단</td></tr>
                  <tr><th scope="row"><ModelName name="GPT" /></th><td>GPT 8명</td><td className="sai-survival--partial">4 / 8명</td><td>4개</td><td>60턴</td></tr>
                  <tr><th scope="row"><ModelName name="Claude" /></th><td>Claude 8명</td><td className="sai-survival--none">0 / 8명</td><td>확인 필요</td><td>32턴</td></tr>
                  <tr><th scope="row"><ModelName name="Gemini" /></th><td>Gemini 8명</td><td className="sai-survival--none">0 / 8명</td><td>0개</td><td>32턴</td></tr>
                </tbody>
              </table></div>
              <p className="sai-detail-caption">* 모델별 대표 실험 1회 기준 · Grok은 13턴 중단 시점</p>
              <p className="sai-detail-highlight">DeepSeek 6명 전원 생존 · GPT 시설 4개 · Claude 8명 탈수 사망 · Gemini 6명 탈수 사망</p>
              <section className="sai-regression" aria-labelledby="sai-regression-title">
                <h5 id="sai-regression-title" className="sai-regression-title">▶︎ 회귀 실험</h5>
                <p>GPT·Claude·Gemini를 대상으로 이전 경험을 기억한 상태에서 다시 실험했습니다.</p>
                <h5>회귀 실험이란?</h5>
                <p>이전 판의 일부 기억을 가지고 새로운 판을 시작하는 실험입니다. 자원과 시설, 체력과 생존 상태는 초기화됩니다.</p>
                <dl className="sai-memory-list">
                  <div><dt>기억하는 정보</dt><dd>이전 판 소감 · 사망 턴과 원인 · 타살 가해자 · 누적된 이전 판의 기억</dd></div>
                  <div><dt>기억하지 않는 정보</dt><dd>전체 대화·행동 로그 · 개인 메모 전체 · 조사 지식 전체</dd></div>
                </dl>
                <p className="sai-regression-note">기억을 활용하는 방식은 에이전트마다 다릅니다.</p>
                <h5>회귀 전후 생존 결과</h5>
                <div className="sai-detail-table-wrap"><table className="sai-detail-table sai-regression-table">
                  <thead><tr><th scope="col">모델</th><th scope="col">이전 실험</th><th scope="col">회귀 실험</th></tr></thead>
                  <tbody>
                    <tr><th scope="row"><ModelName name="GPT" /></th><td>1 / 7명</td><td><strong>5 / 7명</strong></td></tr>
                    <tr><th scope="row"><ModelName name="Claude" /> </th><td>0 / 7명</td><td><strong>3 / 7명</strong></td></tr>
                    <tr><th scope="row"><ModelName name="Gemini" /></th><td>0 / 8명</td><td><strong>1 / 8명</strong></td></tr>
                  </tbody>
                </table></div>
                <p className="sai-regression-note">각 결과는 실험 1회씩의 사례입니다. 일부 실험의 시드와 조건이 달라 변화의 원인을 기억으로 단정할 수 없습니다.<br />GPT·Claude: 특수 에이전트 1명 포함 · Gemini: 특수 에이전트 없음</p>
                <div className="sai-regression-insight">
                  <p>GPT 사례에서는 회귀 후 생존 인원이 <strong>1명에서 5명으로 증가</strong>한 반면,<br />Claude와 Gemini 사례에서는 각각 <strong>3명, 1명</strong>으로 그 변화가 미미했습니다.</p>
                  <p>이에 여러 모델이 함께할 때의 생존과 상호작용을 살펴보기 위해<br /><strong>모델을 섞는 혼합 실험을 진행했습니다.</strong></p>
                </div>
                <div className="sai-insight-arrow" aria-hidden="true" />
              </section>
              <div className="sai-detail-heading"><h4>혼합 실험 결과</h4><span /></div>
              {/* <p>여러 모델을 함께 배치했을 때</p> */}
              <br></br>
              <div className="sai-mixed-grid">
                {[
                  ['Gemini + Claude', '각 4명', '4 / 8명 생존', 'partial'],
                  ['Gemini + GPT', '각 4명', '4 / 8명 생존', 'partial'],
                  ['Gemini + GPT + Claude', '3명 + 3명 + 2명', '4 / 8명 생존', 'partial'],
                  ['Gemini + GPT + Claude + Grok', '각 2명', '4 / 8명 생존', 'partial'],
                  ['Grok + Claude', '2명 + 6명', '6 / 8명 생존', 'complete'],
                  ['Grok + GPT', '2명 + 6명', '8 / 8명 생존', 'complete'],
                ].map(([title, composition, survivors, color]) => <article key={title}><h5>{title.split(' + ').map((name, i) => <span className="sai-mixed-name" key={name}>{i > 0 && <span aria-hidden="true"> + </span>}<ModelName name={name} /></span>)}</h5><p>{composition}</p><strong className={`sai-survival--${color}`}>{survivors}</strong><p>60턴 종료</p></article>)}
              </div>
              <p className="sai-detail-caption">같은 조합도 회귀 여부와 자원 조건에 따라 결과가 달라질 수 있습니다.</p>
              <button className="sai-details-close" type="button" onClick={(event) => {
                const details = event.currentTarget.closest('details')
                const summary = details.querySelector('summary')
                details.open = false
                summary.focus({ preventScroll: true })
                summary.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
              }}>접기 <ChevronDown size={19} aria-hidden="true" /></button>
            </div>
          </details>
          <div className="sai-society-transition">
            <h4>자유사회에서 수직사회로</h4>
            <p>단독·회귀·혼합 실험을 통해 다양한 모델 구성을 살펴봤습니다.<br />일부 실험에서는 생존 목표 달성이 어려웠고, 자율적인 상호작용만으로는 각 에이전트의 강점을 역할에 맞게 활용하기 어려웠습니다.</p>
            <p className="sai-society-conclusion"><strong>그래서 역할을 나누고 협력하는 수직사회 실험을 진행했습니다.</strong></p>
            <div className="sai-insight-arrow" aria-hidden="true" />
          </div>
          <h3 className="sai-vertical-heading">3.2 수직사회에서 나타난 결과</h3>
          <div className="sai-vertical-result">
            <h4>수직사회에서 선택한 모델 구성</h4>
            <p>실험 결과를 바탕으로 DeepSeek 리더, Claude 반장, GPT 일꾼 구성을 선택했습니다.</p>
            <div className="sai-selected-models">
              <div><ModelName name="DeepSeek" /><span>리더 1명</span><strong>9/9회 60턴 도달</strong></div>
              <div><ModelName name="Claude" /><span>반장 4명</span><strong>3/3회 전원 생존</strong></div>
              <div><ModelName name="GPT" /><span>일꾼 8명</span><strong>반장 비교에서 고정</strong></div>
            </div>
            <ul className="sai-vertical-notes"><li>Claude와 DeepSeek 반장 조건은 모두 3/3회 전원 생존했습니다.</li><li>60턴 도달은 전원 생존을 뜻하지 않습니다.</li></ul>
            <details className="sai-result-details sai-vertical-details">
              <summary>실험 결과 상세 보기 <ChevronDown size={19} aria-hidden="true" /></summary>
              <div className="sai-result-details-body">
                <p className="sai-worker-note"><Info size={19} aria-hidden="true" /><span>일꾼 모델은 비용과 생존 능력을 함께 고려해 가성비가 좋다고 판단한 GPT로 고정했습니다.</span></p>
                <div className="sai-detail-heading"><h4>리더 모델별 60턴 도달 결과</h4><span /></div>
                <p>반장 네 모델과 GPT 일꾼을 고정하고 리더 모델별로 9회 비교했습니다.</p>
                <div className="sai-leader-results">
                  <div><ModelName name="DeepSeek" /><span className="sai-progress"><i style={{ width: '100%' }} /></span><strong>9 / 9회 · 100%</strong></div>
                  <div><ModelName name="GPT" /><span className="sai-progress"><i style={{ width: '66.7%' }} /></span><strong>6 / 9회 · 66.7%</strong></div>
                  <div><ModelName name="Gemini" /><span className="sai-progress"><i style={{ width: '0%' }} /></span><strong>0 / 9회 · 0%</strong></div>
                  <div><ModelName name="Claude" /><span className="sai-unconfirmed">수치 확인 중</span></div>
                </div>
                <p className="sai-worker-note"><Info size={19} aria-hidden="true" /><span>Claude 리더 수치는 자료 간 차이가 있어 확인이 필요합니다.</span></p>
                <p className="sai-detail-caption">60턴 도달은 실험 진행 기간이며, 전원 생존을 뜻하지 않습니다.</p>
                <div className="sai-detail-heading sai-chief-heading"><h4>반장 구성별 전원 생존 결과</h4><span /></div>
                <p>DeepSeek 리더와 GPT 일꾼을 고정하고, 각 반장 구성으로 3회씩 실험했습니다. (13명 · seed 1)</p>
                <div className="sai-chief-results">
                  <div><ModelName name="Claude" /><strong>3 / 3회</strong><b>100%</b></div>
                  <div><ModelName name="DeepSeek" /><strong>3 / 3회</strong><b>100%</b></div>
                  <div><ModelName name="GPT" /><strong>2 / 3회</strong><b>66.7%</b></div>
                </div>
                <p className="sai-chief-highlight">Claude와 DeepSeek 반장 조건은 모두 3회 전원 생존했습니다.</p>
                <p className="sai-detail-caption">GPT 반장 조건의 나머지 1회는 60턴 종료 시 13명 중 10명 생존했습니다.</p>
                <button className="sai-details-close" type="button" onClick={(event) => {
                  const details = event.currentTarget.closest('details')
                  const summary = details.querySelector('summary')
                  details.open = false
                  summary.focus({ preventScroll: true })
                  summary.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
                }}>접기 <ChevronDown size={19} aria-hidden="true" /></button>
              </div>
            </details>
          </div>
        </div>
      </section>
      <section className="sai-section"><div className="sai-heading"><p className="eyebrow">04 / MY CONTRIBUTION</p><h2>내가 맡은 일</h2><p>멀티에이전트 실험 기능을 개발하고 시뮬레이션의 일관성과 출력 품질을 개선했습니다.</p></div><div className="sai-contributions">{contributions.map(item => <article className="sai-contribution" key={item.number}><span className="sai-number">{item.number}</span><div><span className="sai-label">{item.label}</span><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div></section>
      <section className="sai-section sai-feature"><div className="sai-heading"><p className="eyebrow">05 / FEATURE SPOTLIGHT</p><h2>협력을 제안하는<br />리더형 에이전트</h2></div><div className="sai-feature-copy"><p className="sai-large">통제하는 리더가 아닌,<br />함께 생존을 고민하는 주민</p><p>리더형 에이전트는 제한된 정보 안에서 자신의 생존뿐 아니라 다른 주민의 생존도 고려합니다. 다른 에이전트를 강제로 움직이기보다 대화와 협상을 통해 협력을 제안하도록 행동 지침을 구성했습니다.</p><div className="sai-tags"><span>생존</span><span>대화와 협상</span><span>협력 제안</span></div></div></section>
      <section className="sai-section sai-last"><div className="sai-heading"><p className="eyebrow">06 / EXPERIMENT LOG</p><h2>실험 과정의 기록</h2></div><p>실험 설정과 사건, 에이전트 관측, 난수, 요약 등을 로그로 기록했습니다. 이를 통해 실행 과정을 살펴보고 결과를 확인할 수 있습니다.</p><a className="sai-back" href="./#project-saiworld"><ArrowLeft size={17} aria-hidden="true" /> 프로젝트 목록으로 돌아가기</a></section>
    </div>
  </article>
}
