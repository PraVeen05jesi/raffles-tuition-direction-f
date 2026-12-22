import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/base.css'
import './styles/bands.css'
import './styles/motion.css'
import { App } from './App'
import { ErrorBoundary } from './components/ErrorBoundary'
import { SITE } from './content/site'

function OuterFallback() {
  return (
    <div className="fallback">
      <div className="shell">
        <h1>{SITE.hero.headline}</h1>
        <p>{SITE.fallback.message}</p>
        <p>
          <a href={SITE.contact.phoneHref}>{SITE.contact.phoneDisplay}</a>
        </p>
        <p>
          {SITE.contact.addressLine1}, {SITE.contact.addressLine2}
        </p>
      </div>
    </div>
  )
}

const rootEl = document.getElementById('root')!
hydrateRoot(
  rootEl,
  <StrictMode>
    <ErrorBoundary fallback={<OuterFallback />}>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
