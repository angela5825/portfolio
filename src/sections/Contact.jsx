import { profile } from '../data/profile.js'
import GithubIcon from '../components/GithubIcon.jsx'

export default function Contact() {
  return <section id="contact" className="section contact"><div className="container">
    <p className="eyebrow">CONTACT</p><h2>Thank you.</h2><p>방문해 주셔서 감사합니다.</p>
    <div className="contact-links">
      {profile.email && <a href={`mailto:${profile.email}`}>Email ↗</a>}
      {profile.github && <a className="contact-github" href={profile.github}>GitHub <GithubIcon /></a>}
      {profile.blog && <a href={profile.blog}>Blog ↗</a>}
    </div>
  </div></section>
}
