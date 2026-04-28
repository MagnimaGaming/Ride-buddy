import { useAppContext } from '../context/AppContext';
import { ArrowLeft, Car, PawPrint, Zap } from 'lucide-react';

export default function RideOptionsScreen() {
  const { navigateTo, selectedRide, setSelectedRide, pets } = useAppContext();

  const rides = [
    { id: 'mini', name: 'Mini', time: '5 min', price: '₹120', icon: Car, petFriendly: false },
    { id: 'auto', name: 'Auto', time: '3 min', price: '₹80', icon: Zap, petFriendly: false },
    { id: 'pet-mini', name: 'Pet Buddy', time: '7 min', price: '₹160', icon: PawPrint, petFriendly: true, desc: 'Specialized safe ride for pets' },
  ];

  const hasPets = pets.length > 0;

  return (
    <div style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <button className="back-btn" onClick={() => navigateTo('map-selection')}>
        <ArrowLeft size={20} />
      </button>
      
      <div style={{ marginTop: '60px', flexGrow: 1, overflowY: 'auto' }} className="hide-scroll">
        <h1 className="title">Choose a ride</h1>
        <p className="subtitle">Recommended based on your profile</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {rides.map(ride => {
            const isSelected = selectedRide?.id === ride.id;
            const isRecommended = hasPets && ride.petFriendly;

            return (
              <div 
                key={ride.id}
                onClick={() => setSelectedRide(ride)}
                style={{
                  background: 'white',
                  borderRadius: '20px',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  border: `2px solid ${isSelected ? 'var(--primary-color)' : 'transparent'}`,
                  boxShadow: isSelected ? '0 8px 20px rgba(255, 107, 107, 0.15)' : '0 4px 12px rgba(0,0,0,0.03)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {isRecommended && (
                  <div style={{
                    position: 'absolute', top: 0, right: 0, background: 'var(--primary-color)',
                    color: 'white', fontSize: '10px', fontWeight: 800, padding: '4px 12px',
                    borderBottomLeftRadius: '12px'
                  }}>
                    RECOMMENDED
                  </div>
                )}
                
                <div style={{ 
                  background: isSelected ? 'rgba(255,107,107,0.1)' : '#f5f5f5', 
                  padding: '12px', borderRadius: '16px', marginRight: '16px' 
                }}>
                  <ride.icon size={32} color={isSelected ? 'var(--primary-color)' : 'var(--text-dark)'} />
                </div>
                
                <div style={{ flexGrow: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-dark)' }}>{ride.name}</span>
                    <span style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-dark)' }}>{ride.price}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-light)' }}>{ride.time} away</span>
                  </div>
                  {ride.desc && (
                    <p style={{ fontSize: '12px', color: 'var(--primary-color)', fontWeight: 700, marginTop: '8px' }}>
                      <PawPrint size={12} style={{ marginRight: '4px' }}/> {ride.desc}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="buttons-group" style={{ paddingBottom: '20px', marginTop: '20px' }}>
        <button 
          className="btn" 
          onClick={() => navigateTo('finding-driver')}
          disabled={!selectedRide}
        >
          Book {selectedRide ? selectedRide.name : 'Ride'}
        </button>
      </div>
    </div>
  );
}
