// src/pages/public/AuthPage.tsx
import { useState } from 'react';
import { SiteChrome } from '../../components/SiteChrome';
import { GoogleMark } from '../../components/ErpIcons';
import { navigateTo } from '../../data/erpData';
import './AuthPage.css';

export type AuthErrorKind = 'none' | 'cancelled' | 'unauthorised';

export interface AuthPageProps {
  onGoogleSignIn?: () => Promise<void> | void;
  onNavigate?: (route: string) => void;
  initialError?: AuthErrorKind;
  showStatePreview?: boolean;
}

const ERROR_COPY: Record<Exclude<AuthErrorKind, 'none'>, string> = {
  cancelled: 'Google sign-in was cancelled or could not complete. Please try again.',
  unauthorised: 'This Google account is not authorised for Punyalan Ltd workspace access.',
};

export function AuthPage({
  onGoogleSignIn,
  onNavigate,
  initialError = 'none',
  showStatePreview = false,
}: AuthPageProps) {
  const [loading, setLoading] = useState(false);
  const [errorKind, setErrorKind] = useState<AuthErrorKind>(initialError);

  async function handleContinue() {
    setErrorKind('none');
    setLoading(true);
    try {
      if (onGoogleSignIn) {
        await onGoogleSignIn();
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 450));
        navigateTo('#/welcome', onNavigate);
      }
    } catch {
      setErrorKind('cancelled');
    } finally {
      setLoading(false);
    }
  }

  return (
    <SiteChrome>
      <section className="auth-page" aria-labelledby="auth-heading">
        <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="auth-card">
            <div className="auth-badge-row">
              <span className="auth-badge">Punyalan Ltd · UK</span>
              <span className="auth-dots" aria-hidden="true">
                <span style={{ backgroundColor: '#F6DD8B' }} />
                <span style={{ backgroundColor: '#E4D9F0' }} />
                <span style={{ backgroundColor: '#CFE0EC' }} />
              </span>
            </div>

            <h1 id="auth-heading" className="auth-title">
              Sign in to workspace
            </h1>

            <p className="auth-sub">
              Internal access for Punyalan Ltd&apos;s UK team.
            </p>

            {errorKind !== 'none' ? (
              <div className="auth-banner" role="alert">
                {ERROR_COPY[errorKind]}
              </div>
            ) : null}

            <button
              type="button"
              className="auth-google-btn"
              disabled={loading}
              onClick={handleContinue}
            >
              <GoogleMark size={18} />
              <span>{loading ? 'Signing in…' : 'Continue with Google'}</span>
            </button>

            <p className="auth-note">Authorised Google accounts only.</p>

            {showStatePreview ? (
              <div className="auth-preview-bar" aria-label="Preview auth states">
                {(['none', 'cancelled', 'unauthorised'] as AuthErrorKind[]).map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    className={
                      'auth-preview-btn' +
                      (errorKind === kind ? ' auth-preview-btn--active' : '')
                    }
                    onClick={() => setErrorKind(kind)}
                  >
                    {kind === 'none'
                      ? 'Default'
                      : kind === 'cancelled'
                        ? 'Failed'
                        : 'Not authorised'}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
