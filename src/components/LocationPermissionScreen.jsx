import { useAppContext } from '../context/AppContext';
import { ArrowLeft } from 'lucide-react';

export default function LocationPermissionScreen() {
  const { navigateTo } = useAppContext();

  return (
    <div style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <button className="back-btn" onClick={() => navigateTo('gender-pet')}>
        <ArrowLeft size={20} />
      </button>
      
      <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', flexGrow: 1 }}>
        <div className="progress-dots" style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '30px' }}>
          <div className="dot" style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(0,0,0,0.1)' }}></div>
          <div className="dot" style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(0,0,0,0.1)' }}></div>
          <div className="dot" style={{ width: '28px', height: '10px', borderRadius: '6px', background: 'var(--primary-color)' }}></div>
        </div>

        <div style={{
          width: '100%', height: '250px', margin: '20px 0 40px',
          background: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><path d="M80 220 L320 220" stroke="%232d3436" stroke-width="6" stroke-linecap="round" stroke-dasharray="20 10"/><circle cx="150" cy="180" r="25" fill="%232d3436"/><circle cx="270" cy="180" r="25" fill="%232d3436"/><path d="M150 180 L180 100 L260 100 L290 180" stroke="%23ff6b6b" stroke-width="12" fill="none" stroke-linejoin="round"/><path d="M190 100 L190 60 Q190 40 210 40 L230 40" stroke="%232d3436" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="210" cy="25" r="20" fill="%232d3436"/><path d="M260 100 Q290 70 310 100" stroke="%232d3436" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="310" cy="90" r="14" fill="%232d3436"/></svg>') no-repeat center/contain`
        }} />
        
        <h1 className="title">Location permission not enabled</h1>
        <p className="subtitle">Sharing location improves ride booking experience</p>
      </div>

      <div className="buttons-group" style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingBottom: '20px' }}>
        <button className="btn" onClick={() => navigateTo('map-selection')}>Allow Permission</button>
        <button className="btn btn-text" onClick={() => navigateTo('map-selection')}>Enter pickup manually</button>
      </div>
    </div>
  );
}
