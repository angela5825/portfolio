import { profile } from '../data/profile.js'

export default function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="container hero-content">
      {/* <p className="eyebrow">PORTFOLIO{profile.role && <> · {profile.role}</>}</p> */}
      <h1 id="hero-title">{profile.headline}</h1>
      <p>{profile.name}의 포트폴리오</p>
      <a className="hero-link" href="#about">더 알아보기 ↓</a>
    </div>
    {/* <span className="hero-cross" aria-hidden="true">+</span> */}
  </section>
}
