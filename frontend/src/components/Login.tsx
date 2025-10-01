import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import './BenchScope.css'; // reuse styles if you like

export default function Login({ onSuccess }: { onSuccess: () => void }) {
  const [u, setU] = useState('');
  const [p, setP] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError(null);
    try {
      const res = await fetch('/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username: u, password: p })
      });
      if (res.ok) onSuccess();
      else setError('Invalid username or password');
    } catch (e: any) {
      setError(e?.message ?? 'Login failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="hb-wrap">
      <div className="hb-container" style={{ maxWidth: 480 }}>
        <Card className="hb-card hb-card--main">
          <div className="hb-cardBody">
            <h2 className="hb-cardTitle">Sign in</h2>
            <form onSubmit={onSubmit} className="bs-composer" style={{ display: 'block' }}>
              <div style={{ marginBottom: 8 }}>
                <input
                  value={u}
                  onChange={(e) => setU(e.target.value)}
                  placeholder="Username"
                  className="bs-input"
                  aria-label="Username"
                />
              </div>
              <div style={{ marginBottom: 12 }}>
                <input
                  value={p}
                  onChange={(e) => setP(e.target.value)}
                  placeholder="Password"
                  className="bs-input"
                  type="password"
                  aria-label="Password"
                />
              </div>
              {error && <div className="bs-error" role="alert">{error}</div>}
              <Button type="submit" disabled={busy || !u || !p} className="bs-send">
                {busy ? 'Signing in…' : 'Sign in'}
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </div>
  );
}
