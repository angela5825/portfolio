export default function Header({ isDetail }) {
  const prefix = isDetail ? './' : ''
  return <header className="site-header">
    <a className="logo" href="./">MY<span>PORTFOLIO</span></a>
    <nav aria-label="주요 메뉴">
      <a href={`${prefix}#about`}>About</a>
      <a href={`${prefix}#project-jjaiya`}>JJAIYA</a>
      <a href={`${prefix}#project-runstop`}>RunStop</a>
      <a href={`${prefix}#project-alibi`}>Alibi</a>
      <a href={`${prefix}#contact`}>Contact</a>
    </nav>
  </header>
}
