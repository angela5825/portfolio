import { profile } from '../data/profile.js'

const clouds = ['cloud-one', 'cloud-two', 'cloud-three', 'cloud-four', 'cloud-five']
const stars = [
  [8, 20], [17, 11], [27, 31], [36, 13], [46, 24], [54, 8], [62, 35],
  [71, 15], [80, 30], [90, 10], [95, 47], [76, 59], [88, 77], [58, 75],
  [42, 85], [22, 77], [7, 64], [32, 57], [66, 91], [97, 88],
  [3, 37], [12, 48], [19, 27], [24, 91], [29, 7], [34, 39], [38, 70],
  [44, 47], [49, 5], [52, 62], [57, 48], [61, 20], [65, 67], [69, 4],
  [73, 82], [78, 42], [82, 7], [85, 66], [91, 54], [96, 28], [94, 70],
]

function Sky() {
  return <div className="hero-sky" aria-hidden="true">
    <div className="sky-glow" />
    {stars.map(([left, top], i) => <span key={i} className={`sky-star ${i % 5 === 0 ? 'sky-star--bright' : ''}`} style={{ left: `${left}%`, top: `${top}%`, '--delay': `${i * -.37}s` }} />)}
    <svg className="constellation constellation-one" viewBox="0 0 240 130" fill="none"><path d="M9 94 55 66 99 72 137 30 178 43 226 8"/><g><circle cx="9" cy="94" r="3"/><circle cx="55" cy="66" r="3"/><circle cx="99" cy="72" r="4"/><circle cx="137" cy="30" r="3"/><circle cx="178" cy="43" r="4"/><circle cx="226" cy="8" r="3"/></g></svg>
    <svg className="constellation constellation-two" viewBox="0 0 150 100" fill="none"><path d="M8 76 48 20 80 51 136 12 M48 20 80 51 61 88"/><g><circle cx="8" cy="76" r="3"/><circle cx="48" cy="20" r="3"/><circle cx="80" cy="51" r="4"/><circle cx="136" cy="12" r="3"/><circle cx="61" cy="88" r="3"/></g></svg>
    <svg className="constellation constellation-leo" viewBox="0 0 260 150" fill="none" aria-label="사자자리"><path d="M17 72 45 40 67 20 91 27 100 47 82 61 67 49 45 40 M17 72 88 91 151 95 218 67 242 112 151 95 126 132"/><g><circle cx="17" cy="72" r="4"/><circle cx="45" cy="40" r="3"/><circle cx="67" cy="20" r="3"/><circle cx="91" cy="27" r="3"/><circle cx="100" cy="47" r="3"/><circle cx="82" cy="61" r="3"/><circle cx="67" cy="49" r="3"/><circle cx="88" cy="91" r="3"/><circle cx="151" cy="95" r="4"/><circle cx="218" cy="67" r="3"/><circle cx="242" cy="112" r="3"/><circle cx="126" cy="132" r="3"/></g></svg>
    <div className="sky-moon"><svg viewBox="0 0 160 160" aria-hidden="true">
      <defs><linearGradient id="moon-fill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".7" stopColor="#f6fffa"/><stop offset="1" stopColor="#c7f3f3"/></linearGradient><clipPath id="moon-shape"><path d="M91 7C45 18 21 57 25 93c4 37 34 59 67 57 29-1 51-19 63-44-21 25-51 30-76 17C39 103 45 43 91 7Z"/></clipPath></defs>
      <path className="moon-body" d="M91 7C45 18 21 57 25 93c4 37 34 59 67 57 29-1 51-19 63-44-21 25-51 30-76 17C39 103 45 43 91 7Z" fill="url(#moon-fill)"/>
      <g clipPath="url(#moon-shape)" fill="#9ddfe9" opacity=".26"><ellipse cx="50" cy="75" rx="10" ry="16"/><ellipse cx="60" cy="96" rx="8" ry="12"/><ellipse cx="73" cy="111" rx="11" ry="8"/><ellipse cx="92" cy="122" rx="8" ry="5"/><ellipse cx="110" cy="127" rx="12" ry="4"/><ellipse cx="47" cy="54" rx="6" ry="10"/></g>
      <g fill="#fff" opacity=".85"><circle cx="57" cy="87" r="1.5"/><circle cx="68" cy="103" r="1.1"/><circle cx="83" cy="117" r="1.5"/><circle cx="103" cy="125" r="1"/></g>
    </svg></div>
    <span className="shooting-star shooting-star-one" /><span className="shooting-star shooting-star-two" /><span className="shooting-star shooting-star-three" />
    {clouds.map(name => <div key={name} className={`sky-cloud ${name}`}>
      <svg viewBox="0 0 300 130" aria-hidden="true">
        <defs>
          <radialGradient id={`cloud-light-${name}`} cx="45%" cy="27%" r="70%"><stop stopColor="#fff" stopOpacity=".95"/><stop offset=".55" stopColor="#ebfbfa" stopOpacity=".65"/><stop offset="1" stopColor="#d0eff7" stopOpacity="0"/></radialGradient>
          <filter id={`cloud-blur-${name}`} x="-30%" y="-50%" width="160%" height="200%"><feGaussianBlur stdDeviation="7" /></filter>
        </defs>
        <g className="cloud-puffs" fill={`url(#cloud-light-${name})`} filter={`url(#cloud-blur-${name})`}>
          <ellipse cx="150" cy="84" rx="135" ry="27"/><ellipse cx="69" cy="68" rx="49" ry="25"/><ellipse cx="113" cy="53" rx="52" ry="35"/><ellipse cx="162" cy="49" rx="48" ry="33"/><ellipse cx="207" cy="65" rx="56" ry="27"/><ellipse cx="249" cy="79" rx="37" ry="18"/>
        </g>
        <path className="cloud-wisp" d="M23 91c48 8 75-1 110 1s72 9 144-3" />
      </svg>
    </div>)}
  </div>
}

export default function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <Sky />
    <div className="container hero-content">
      <h1 id="hero-title">{profile.headline}</h1>
      <p>{profile.name}의 포트폴리오</p>
      <a className="hero-link" href="#about">더 알아보기 ↓</a>
    </div>
  </section>
}
