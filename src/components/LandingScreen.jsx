import { useAppContext } from '../context/AppContext';
import { Zap, ShieldCheck, PawPrint } from 'lucide-react';

export default function LandingScreen() {
  const { navigateTo } = useAppContext();

  return (
    <div style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className="header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div className="logo" style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-dark)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <PawPrint color="var(--primary-color)" />
          Ride Buddy
        </div>
        <div className="nav" style={{ display: 'flex', gap: '16px', fontSize: '13px', fontWeight: 700, color: 'var(--text-dark)' }}>
          <span>About us</span>
          <span>Contact</span>
          <span>Service</span>
          <span>Help</span>
        </div>
      </div>

      <div className="landing-banner" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
        <div className="landing-image" style={{ 
          width: '100%', height: '220px', marginBottom: '24px',
          background: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><circle cx="200" cy="150" r="120" fill="%23fff" opacity="0.4"/><path d="M130 190 Q150 120 200 120 T270 190" stroke="%23ff6b6b" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="160" cy="100" r="18" fill="%232d3436"/><circle cx="240" cy="100" r="18" fill="%232d3436"/><path d="M185 140 Q200 160 215 140" stroke="%232d3436" stroke-width="8" fill="none" stroke-linecap="round"/></svg>') no-repeat center/contain`
        }} />
        <h1 className="title">Your Ride,<br/>Your Buddy</h1>
        <p className="subtitle">Fast, safe, and comfortable rides for people and pets.</p>
      </div>

      <div className="features" style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '30px' }}>
        <div className="feature-item" style={{ display: 'flex', alignItems: 'center', gap: '16px', background: 'rgba(255,255,255,0.7)', padding: '16px 20px', borderRadius: '20px', fontWeight: 700, color: 'var(--text-dark)' }}>
          <Zap color="var(--primary-color)" />
          Quick pickups for humans
        </div>
        <div className="feature-item" style={{ display: 'flex', alignItems: 'center', gap: '16px', background: 'rgba(255,255,255,0.7)', padding: '16px 20px', borderRadius: '20px', fontWeight: 700, color: 'var(--text-dark)' }}>
          <ShieldCheck color="var(--primary-color)" />
          Safe rides for pets
        </div>
      </div>

      <div className="buttons-group" style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: 'auto', paddingBottom: '20px' }}>
        <button className="btn" onClick={() => navigateTo('phone')}>Start Riding</button>
        <button className="btn btn-outline" onClick={() => navigateTo('phone')}>Advance Ride</button>
      </div>
    </div>
  );
}
