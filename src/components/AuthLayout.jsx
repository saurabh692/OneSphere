import Logo from './Logo'
import Orb from './Orb'

// Shared frame for both pages: brand panel on one side, form on the other.
export default function AuthLayout({ title, children }) {
  return (
    <div className="auth">
      <aside className="brand">
        <Logo />
        <Orb />
        <p className="tagline">One platform. Everything connected.</p>
      </aside>
      <main className="panel">
        <div className="panel-content">
          <h1>{title}</h1>
          {children}
        </div>
      </main>
    </div>
  )
}
