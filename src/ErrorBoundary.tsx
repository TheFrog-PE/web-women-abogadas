import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[WIC ErrorBoundary]', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#0A1128',
            color: '#FFFFFF',
            padding: '2rem',
            fontFamily: "'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif",
            textAlign: 'center',
          }}
        >
          <div
            style={{
              maxWidth: '480px',
              width: '100%',
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(230, 175, 252, 0.25)',
              borderRadius: '20px',
              padding: '2.5rem 2rem',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)',
            }}
          >
            <div
              style={{
                display: 'inline-block',
                fontSize: '0.72rem',
                fontWeight: 800,
                letterSpacing: '2px',
                color: '#E6AFFC',
                textTransform: 'uppercase',
                marginBottom: '0.75rem',
              }}
            >
              WIC COLOMBIA
            </div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0 0 0.75rem 0', color: '#FFFFFF' }}>
              Ocurrió un inconveniente inesperado
            </h1>
            <p style={{ fontSize: '0.92rem', color: '#CBD5E1', lineHeight: 1.6, margin: '0 0 1.75rem 0' }}>
              No te preocupes, tus datos están seguros. Recarga la página o vuelve al inicio para continuar navegando.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => window.location.reload()}
                style={{
                  backgroundColor: '#af1daa',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '0.8rem 1.6rem',
                  borderRadius: '9999px',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                }}
              >
                Recargar página
              </button>
              <a
                href="/"
                style={{
                  backgroundColor: 'transparent',
                  color: '#E6AFFC',
                  border: '1px solid rgba(230, 175, 252, 0.5)',
                  padding: '0.8rem 1.6rem',
                  borderRadius: '9999px',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  textDecoration: 'none',
                }}
              >
                Volver al Inicio
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
