import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="page-head">
      <h1>Page not found<span className="greeting-dot">.</span></h1>
      <p className="welcome-sub">That link doesn't match anything in Aurelia.</p>
      <Link className="primary-button inline" to="/">Back to dashboard</Link>
    </section>
  )
}
