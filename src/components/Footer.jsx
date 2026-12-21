import { profile } from '../data/profile.js'

export default function Footer() {
  return <footer className="site-footer"><span>MY PORTFOLIO</span><span>© {new Date().getFullYear()} {profile.name}</span></footer>
}
