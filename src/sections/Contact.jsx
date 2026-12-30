import { Mail, Phone } from 'lucide-react'
import { profile } from '../data/profile.js'

export default function Contact() {
  return <section id="contact" className="section contact"><div className="contact-planes" aria-hidden="true"><svg className="contact-plane contact-plane--one" viewBox="0 0 100 76" fill="none" aria-hidden="true"><path d="M4 34 94 5 65 69 48 48 34 61 35 43 4 34Z" fill="rgba(255,255,255,.38)" stroke="white" strokeWidth="2.5" strokeLinejoin="round"/><path d="M35 43 94 5 48 48 34 61 35 43Z" fill="rgba(255,255,255,.35)" stroke="white" strokeWidth="2" strokeLinejoin="round"/><path d="M48 48 65 69 94 5" stroke="white" strokeWidth="2" strokeLinejoin="round"/></svg></div><div className="container">
    <h2>Contact</h2><p>방문해 주셔서 감사합니다.</p>
    {(profile.email || profile.phone) && <div className="contact-details">
      {profile.email && <a href={`mailto:${profile.email}`}><Mail size={22} aria-hidden="true" /><strong>{profile.email}</strong></a>}
      {/* {profile.phone && <a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}><Phone size={22} aria-hidden="true" /><strong>{profile.phone}</strong></a>} */}
    </div>}
  </div></section>
}
