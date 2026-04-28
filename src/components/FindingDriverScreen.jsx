import { useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { motion } from 'framer-motion';

export default function FindingDriverScreen() {
  const { navigateTo } = useAppContext();

  useEffect(() => {
    // Simulate finding a driver
    const timer = setTimeout(() => {
      navigateTo('active-ride');
    }, 4000);

    return () => clearTimeout(timer);
  }, [navigateTo]);

  return (
    <div style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      
      <div style={{ position: 'relative', width: '200px', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Radar Ping Animation */}
        <motion.div 
          animate={{ scale: [1, 2, 2.5], opacity: [0.8, 0.4, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          style={{
            position: 'absolute',
            width: '100px', height: '100px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary-color)',
            zIndex: 1
          }}
        />
        <motion.div 
          animate={{ scale: [1, 1.5, 2], opacity: [0.8, 0.2, 0] }}
          transition={{ duration: 2, delay: 0.5, repeat: Infinity, ease: "easeOut" }}
          style={{
            position: 'absolute',
            width: '100px', height: '100px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary-color)',
            zIndex: 1
          }}
        />
        
        {/* Center Dot */}
        <div style={{
          width: '80px', height: '80px',
          borderRadius: '50%',
          backgroundColor: 'white',
          boxShadow: '0 8px 24px rgba(255, 107, 107, 0.3)',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '4px solid var(--primary-color)'
        }}>
          <span style={{ fontSize: '24px' }}>🚕</span>
        </div>
      </div>

      <h1 className="title" style={{ marginTop: '40px', textAlign: 'center' }}>Finding your<br/>Ride Buddy...</h1>
      <p className="subtitle" style={{ textAlign: 'center' }}>Contacting drivers nearby</p>

    </div>
  );
}
