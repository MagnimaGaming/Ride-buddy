import { useAppContext } from '../context/AppContext';
import { ArrowLeft } from 'lucide-react';

export default function PhoneScreen() {
  const { navigateTo, phoneNumber, setPhoneNumber } = useAppContext();

  return (
    <div style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <button className="back-btn" onClick={() => navigateTo('landing')}>
        <ArrowLeft size={20} />
      </button>
      
      <div style={{ marginTop: '60px', flexGrow: 1 }}>
        <div className="progress-dots" style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '30px' }}>
          <div className="dot" style={{ width: '28px', height: '10px', borderRadius: '6px', background: 'var(--primary-color)' }}></div>
          <div className="dot" style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(0,0,0,0.1)' }}></div>
          <div className="dot" style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(0,0,0,0.1)' }}></div>
        </div>

        <h1 className="title">What's your number?</h1>
        <p className="subtitle">We'll send a code to verify your account</p>
        
        <div style={{ 
          display: 'flex', alignItems: 'center', background: 'white', 
          borderRadius: '20px', padding: '8px 20px', boxShadow: 'var(--shadow)' 
        }}>
          <span style={{ fontWeight: 800, color: 'var(--text-dark)', marginRight: '16px', paddingRight: '16px', borderRight: '2px solid #f0f0f0', fontSize: '18px' }}>
            +91
          </span>
          <input 
            type="tel" 
            placeholder="00000 00000" 
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            style={{ border: 'none', outline: 'none', fontSize: '20px', fontWeight: 700, padding: '16px 0', width: '100%', color: 'var(--text-dark)', background: 'transparent' }}
            autoFocus
          />
        </div>
      </div>

      <div className="buttons-group" style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingBottom: '20px' }}>
        <button 
          className="btn" 
          onClick={() => navigateTo('gender-pet')}
          disabled={phoneNumber.length < 10}
        >
          Continue
        </button>
        <p style={{ textAlign: 'center', fontSize: '13px', color: 'var(--text-light)', fontWeight: 600 }}>
          By continuing, you agree to our <a href="#" style={{ color: 'var(--text-dark)', fontWeight: 800, textDecoration: 'none' }}>Terms</a> & <a href="#" style={{ color: 'var(--text-dark)', fontWeight: 800, textDecoration: 'none' }}>Privacy</a>
        </p>
      </div>
    </div>
  );
}
