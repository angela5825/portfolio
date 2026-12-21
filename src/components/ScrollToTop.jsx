export default function ScrollToTop() {
  return <button className="scroll-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="페이지 상단으로 이동">↑</button>
}
