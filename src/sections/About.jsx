import { profile } from '../data/profile.js'
import { SquareArrowUpRightExit } from 'lucide-react'
import GithubIcon from '../components/GithubIcon.jsx'

export default function About() {
  const links = [
    ['GitHub', profile.github],
    ['Blog', profile.blog],
  ]

  return <section id="about" className="section about-section"><div className="container">
  <h2>/About me</h2>
    <div className="about-grid">
      <img className="profile-photo" src={`${import.meta.env.BASE_URL}images/profile.JPG`} alt="프로필 사진" />
      <div className="about-content">
        <p className="about-intro">{profile.introduction}</p>
        <div className="about-details">
          <section className="about-group">
            <h3>ABOUT</h3>
            <dl className="about-info">
              <div><dt>이름</dt><dd>{profile.name}</dd></div>
              <div><dt>직무</dt><dd>{profile.role}</dd></div>
            </dl>
          </section>
          <section className="about-group">
            <h3>CONTACT</h3>
            <ul className="about-links">{links.map(([label, url]) => <li key={label}>
              {url ? <a href={url}>{label}{label === 'GitHub' ? <GithubIcon /> : <SquareArrowUpRightExit size={16} aria-hidden="true" />}</a> : <span>{label}{label === 'GitHub' ? <GithubIcon /> : <SquareArrowUpRightExit size={16} aria-hidden="true" />}<small>주소 입력 필요</small></span>}
            </li>)}</ul>
          </section>
          <section className="about-group about-background">
            <h3>EDUCATION</h3>
            {profile.education.length ? <ul className="about-background-list">{profile.education.map((item, i) => <li key={i}>{item}</li>)}</ul> : <p className="about-empty">학력과 교육과정을 입력해 주세요.</p>}
          </section>
        </div>
      </div>
    </div>
  </div></section>
}
