import { useState } from 'react'
import { Terminal } from 'lucide-react'
import AsciiArt from './AsciiArt'
import { portfolio } from './content'

type PanelTab = 'topology' | 'env' | 'portrait'

const topologyLines = [
  '[REACT + TS] ---> [REST / EXPRESS]',
  '                        |',
  '          [DOCKER] -> [GHCR]',
  '                        |',
  '          [K3S + ARGO CD]',
  '                        |',
  '          [CLOUDFLARE TUNNEL]',
].join('\n')

export default function HeroPanel() {
  const [activeTab, setActiveTab] = useState<PanelTab>(portfolio.portraitUrl ? 'portrait' : 'topology')

  return (
    <aside className="hero-terminal" aria-label="System profile panel">
      <div className="hero-terminal-bar">
        <div className="hero-terminal-title">
          <Terminal size={14} aria-hidden="true" />
          <span>sys // profile</span>
        </div>
        <div className="hero-terminal-tabs" role="tablist" aria-label="Profile view mode">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'topology'}
            className={activeTab === 'topology' ? 'is-active' : ''}
            onClick={() => setActiveTab('topology')}
          >
            topology
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'env'}
            className={activeTab === 'env' ? 'is-active' : ''}
            onClick={() => setActiveTab('env')}
          >
            .env
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'portrait'}
            className={activeTab === 'portrait' ? 'is-active' : ''}
            onClick={() => setActiveTab('portrait')}
          >
            {portfolio.portraitUrl ? 'photo' : 'ascii'}
          </button>
        </div>
      </div>

      <div className="hero-terminal-body" role="tabpanel">
        {activeTab === 'topology' && (
          <div className="hero-terminal-code">
            <p className="hero-terminal-comment"># Self-hosted &amp; full-stack workflow focus</p>
            <pre className="ascii-art">{topologyLines}</pre>
          </div>
        )}

        {activeTab === 'env' && (
          <dl className="hero-env-list">
            <div>
              <dt>NAME</dt>
              <dd>{portfolio.name}</dd>
            </div>
            <div>
              <dt>ROLE</dt>
              <dd>{portfolio.targetRole}</dd>
            </div>
            <div>
              <dt>EDUCATION</dt>
              <dd>Mahidol Univ. · B.Sc. DST (3.36)</dd>
            </div>
            <div>
              <dt>EXPERIENCE</dt>
              <dd>GoFive · AI Engineer Intern (2026)</dd>
            </div>
            <div>
              <dt>GITHUB</dt>
              <dd>github.com/IICeGM</dd>
            </div>
          </dl>
        )}

        {activeTab === 'portrait' && (
          portfolio.portraitUrl ? (
            <img
              className="hero-portrait"
              src={portfolio.portraitUrl}
              alt={portfolio.portraitAlt || `Portrait of ${portfolio.name}`}
            />
          ) : (
            <div className="hero-terminal-ascii">
              <AsciiArt kind="portrait" />
            </div>
          )
        )}
      </div>

      <div className="hero-terminal-footer">
        <span className="hero-terminal-dot" aria-hidden="true" />
        <span>BASED IN BANGKOK · OPEN FOR INTERNSHIPS</span>
      </div>
    </aside>
  )
}
