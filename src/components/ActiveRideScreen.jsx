import { useAppContext } from '../context/AppContext';
import { Phone, MessageSquare, ShieldAlert, Star } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Polyline } from 'react-leaflet';
import L from 'leaflet';

export default function ActiveRideScreen() {
  const { navigateTo, selectedRide, pickupLocation, dropoffLocation } = useAppContext();

  // Mock Map Route
  const route = [
    [17.3850, 78.4867],
    [17.3900, 78.4900],
    [17.4000, 78.5000]
  ];

  return (
    <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      {/* Map Container */}
      <div style={{ flexGrow: 1, position: 'relative', zIndex: 0 }}>
        <MapContainer center={pickupLocation || [17.3850, 78.4867]} zoom={13} zoomControl={false} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; OSM'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {pickupLocation && <Marker position={pickupLocation} />}
          {dropoffLocation && <Marker position={dropoffLocation} />}
          <Polyline positions={route} color="var(--primary-color)" weight={4} />
        </MapContainer>

        <div style={{
          position: 'absolute', top: '24px', left: '50%', transform: 'translateX(-50%)',
          background: 'white', padding: '12px 24px', borderRadius: '30px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)', zIndex: 10,
          fontWeight: 800, color: 'var(--text-dark)', fontSize: '18px'
        }}>
          Arriving in 3 min
        </div>
      </div>

      {/* Driver Details Bottom Sheet */}
      <div style={{ 
        background: 'white', 
        padding: '24px', 
        borderTopLeftRadius: '32px', 
        borderTopRightRadius: '32px',
        boxShadow: '0 -10px 20px rgba(0,0,0,0.05)',
        zIndex: 10,
        position: 'relative'
      }}>
        
        {/* Driver Info */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
          <div style={{ 
            width: '60px', height: '60px', borderRadius: '50%', background: '#f0f0f0',
            marginRight: '16px', overflow: 'hidden'
          }}>
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Driver" style={{ width: '100%', height: '100%' }} />
          </div>
          <div style={{ flexGrow: 1 }}>
            <h2 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-dark)' }}>Ramesh K.</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '14px', fontWeight: 700, color: 'var(--text-light)' }}>
              <Star size={14} fill="#FFD700" color="#FFD700" /> 4.9
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ background: '#f5f5f5', padding: '4px 12px', borderRadius: '8px', fontSize: '16px', fontWeight: 800, color: 'var(--text-dark)' }}>
              TS 09 AB 1234
            </div>
            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-light)', marginTop: '4px' }}>
              White Swift Dzire
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
          <button style={{ 
            flexGrow: 1, background: '#f5f5f5', border: 'none', padding: '16px', 
            borderRadius: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center' 
          }}>
            <Phone size={20} color="var(--text-dark)" />
          </button>
          <button style={{ 
            flexGrow: 1, background: '#f5f5f5', border: 'none', padding: '16px', 
            borderRadius: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center' 
          }}>
            <MessageSquare size={20} color="var(--text-dark)" />
          </button>
          <button style={{ 
            flexGrow: 1, background: '#fff0f0', border: 'none', padding: '16px', 
            borderRadius: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center' 
          }}>
            <ShieldAlert size={20} color="var(--primary-color)" />
          </button>
        </div>

        {/* OTP and Payment */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: '#f9f9f9', borderRadius: '16px', marginBottom: '24px' }}>
          <div>
            <div style={{ fontSize: '13px', color: 'var(--text-light)', fontWeight: 600 }}>Payment</div>
            <div style={{ fontSize: '16px', color: 'var(--text-dark)', fontWeight: 800 }}>Cash - {selectedRide?.price || '₹120'}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '13px', color: 'var(--text-light)', fontWeight: 600 }}>PIN</div>
            <div style={{ fontSize: '24px', color: 'var(--text-dark)', fontWeight: 800, letterSpacing: '4px' }}>4092</div>
          </div>
        </div>

        <button 
          className="btn btn-outline" 
          onClick={() => {
            // Reset flow
            navigateTo('landing');
          }}
          style={{ width: '100%' }}
        >
          Cancel Ride
        </button>
      </div>
    </div>
  );
}
