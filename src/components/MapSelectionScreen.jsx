import { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { ArrowLeft, MapPin, Search, Navigation } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

// Fix for default marker icon in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function LocationMarker({ position, setPosition }) {
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
    },
  });

  return position === null ? null : (
    <Marker position={position}></Marker>
  );
}

export default function MapSelectionScreen() {
  const { navigateTo, pickupLocation, setPickupLocation, dropoffLocation, setDropoffLocation } = useAppContext();
  const [selectingPickup, setSelectingPickup] = useState(true);
  
  // Default to somewhere
  const defaultCenter = [17.3850, 78.4867]; // Hyderabad, India

  const handleConfirm = () => {
    if (selectingPickup) {
      setSelectingPickup(false);
    } else {
      navigateTo('ride-options');
    }
  };

  return (
    <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <button className="back-btn" onClick={() => navigateTo('location-permission')}>
        <ArrowLeft size={20} />
      </button>

      {/* Map Container */}
      <div style={{ flexGrow: 1, position: 'relative', zIndex: 0 }}>
        <MapContainer center={defaultCenter} zoom={13} zoomControl={false} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <LocationMarker 
            position={selectingPickup ? pickupLocation : dropoffLocation} 
            setPosition={selectingPickup ? setPickupLocation : setDropoffLocation} 
          />
        </MapContainer>
      </div>

      {/* Location Bottom Sheet */}
      <div style={{ 
        background: 'white', 
        padding: '24px', 
        borderTopLeftRadius: '32px', 
        borderTopRightRadius: '32px',
        boxShadow: '0 -10px 20px rgba(0,0,0,0.05)',
        zIndex: 10,
        position: 'relative'
      }}>
        <h2 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '16px' }}>
          {selectingPickup ? 'Where are you?' : 'Where to?'}
        </h2>

        <div style={{
          display: 'flex', alignItems: 'center', background: '#f5f5f5', 
          borderRadius: '16px', padding: '12px 16px', marginBottom: '16px'
        }}>
          {selectingPickup ? <Navigation size={20} color="var(--primary-color)" /> : <MapPin size={20} color="var(--primary-color)" />}
          <input 
            type="text" 
            placeholder={selectingPickup ? "Search pickup location" : "Search destination"}
            style={{ border: 'none', outline: 'none', background: 'transparent', marginLeft: '12px', width: '100%', fontSize: '16px', fontWeight: 600 }}
            readOnly
            value={selectingPickup ? (pickupLocation ? "Selected on map" : "") : (dropoffLocation ? "Selected on map" : "")}
          />
          <Search size={20} color="var(--text-light)" />
        </div>

        <button 
          className="btn" 
          onClick={handleConfirm}
          disabled={selectingPickup ? !pickupLocation : !dropoffLocation}
        >
          Confirm {selectingPickup ? 'Pickup' : 'Destination'}
        </button>
      </div>
    </div>
  );
}
