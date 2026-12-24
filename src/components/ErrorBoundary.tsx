import { Component, type ReactNode, type ErrorInfo } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info.componentStack)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#07070D',
        color: '#ffffff',
        fontFamily: 'system-ui, sans-serif',
        padding: '2rem',
        textAlign: 'center',
      }}>
        <svg width="48" height="48" viewBox="0 0 64 64" style={{ marginBottom: '1.25rem', opacity: 0.7 }}>
          <g stroke="#9DD6FF" strokeLinecap="round">
            <line x1="32" y1="7"  x2="32" y2="17" strokeWidth="2.5"/>
            <line x1="32" y1="47" x2="32" y2="57" strokeWidth="2.5"/>
            <line x1="7"  y1="32" x2="17" y2="32" strokeWidth="2.5"/>
            <line x1="47" y1="32" x2="57" y2="32" strokeWidth="2.5"/>
            <line x1="14" y1="14" x2="21" y2="21" strokeWidth="2"/>
            <line x1="43" y1="43" x2="50" y2="50" strokeWidth="2"/>
            <line x1="50" y1="14" x2="43" y2="21" strokeWidth="2"/>
            <line x1="21" y1="43" x2="14" y2="50" strokeWidth="2"/>
          </g>
          <circle cx="32" cy="32" r="7"   fill="#9DD6FF"/>
          <circle cx="32" cy="32" r="3.5" fill="#07070D"/>
        </svg>

        <h1 style={{ fontSize: '1.375rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          Something went wrong
        </h1>
        <p style={{ color: '#666', marginBottom: '1.75rem', maxWidth: '400px', lineHeight: 1.6 }}>
          {this.state.error?.message ?? 'An unexpected error occurred. Please reload the page.'}
        </p>
        <button
          onClick={() => window.location.reload()}
          style={{
            padding: '0.6rem 1.75rem',
            background: '#9DD6FF',
            color: '#07070D',
            border: 'none',
            borderRadius: '99px',
            fontWeight: 700,
            cursor: 'pointer',
            fontSize: '0.8rem',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          Reload page
        </button>
      </div>
    )
  }
}
