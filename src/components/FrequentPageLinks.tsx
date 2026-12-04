import { workspaceNavigation, type MenuItem } from './navigation'

function matchesPath(path: string, href: string) {
  return path === href || (href !== '/' && path.startsWith(`${href}/`))
}

export function FrequentPageLinks() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const currentModule = workspaceNavigation.find(item =>
    (item.href && matchesPath(path, item.href))
    || item.children?.some(child => child.href && matchesPath(path, child.href)),
  )
  const links: MenuItem[] = currentModule?.quickLinks
    ?? currentModule?.children?.filter(item => item.quickLink) ?? []
  const visibleLinks = links.filter(item => item.href && path !== item.href)

  if (!visibleLinks.length) return null

  return <nav className="app-quick-links" aria-label="Frequently used pages">
    <span className="app-quick-links__heading">Quick links</span>
    {visibleLinks.map(({ label, href, icon: Icon }) => <a
      className="app-quick-links__link"
      href={href}
      key={href}
    >
      {Icon && <Icon size={13} aria-hidden="true" />}
      <span>{label}</span>
    </a>)}
  </nav>
}
