import { useAppContext } from '../context/AppContext';
import { ArrowLeft, User, UserRound, Users, Dog, Cat, Bird } from 'lucide-react';

export default function GenderPetScreen() {
  const { navigateTo, gender, setGender, pets, togglePet, otherPet, setOtherPet } = useAppContext();

  const OptionCard = ({ icon: Icon, label, selected, onClick }) => (
    <div 
      onClick={onClick}
      style={{
        background: selected ? '#fff8f8' : 'white',
        borderRadius: '20px',
        padding: '20px 8px',
        textAlign: 'center',
        cursor: 'pointer',
        border: `2px solid ${selected ? 'var(--primary-color)' : 'transparent'}`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px',
        boxShadow: selected ? '0 4px 16px rgba(255, 107, 107, 0.15)' : '0 4px 12px rgba(0,0,0,0.02)',
        transition: 'all 0.3s ease'
      }}
    >
      <Icon size={28} color={selected ? 'var(--primary-color)' : 'var(--text-light)'} />
      <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-dark)' }}>{label}</span>
    </div>
  );

  return (
    <div style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <button className="back-btn" onClick={() => navigateTo('phone')}>
        <ArrowLeft size={20} />
      </button>
      
      <div style={{ marginTop: '60px', flexGrow: 1, overflowY: 'auto' }} className="hide-scroll">
        <div className="progress-dots" style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '30px' }}>
          <div className="dot" style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(0,0,0,0.1)' }}></div>
          <div className="dot" style={{ width: '28px', height: '10px', borderRadius: '6px', background: 'var(--primary-color)' }}></div>
          <div className="dot" style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(0,0,0,0.1)' }}></div>
        </div>

        <h2 className="title">Tell us about you</h2>
        
        <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-dark)', margin: '24px 0 16px' }}>Select Your Gender</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
          <OptionCard icon={User} label="Male" selected={gender === 'Male'} onClick={() => setGender('Male')} />
          <OptionCard icon={UserRound} label="Female" selected={gender === 'Female'} onClick={() => setGender('Female')} />
          <OptionCard icon={Users} label="Others" selected={gender === 'Others'} onClick={() => setGender('Others')} />
        </div>

        <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-dark)', margin: '24px 0 16px' }}>Select if you have pets</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
          <OptionCard icon={Dog} label="Dog" selected={pets.includes('Dog')} onClick={() => togglePet('Dog')} />
          <OptionCard icon={Cat} label="Cat" selected={pets.includes('Cat')} onClick={() => togglePet('Cat')} />
          <OptionCard icon={Bird} label="Bird" selected={pets.includes('Bird')} onClick={() => togglePet('Bird')} />
        </div>

        <input 
          type="text" 
          placeholder="Other pet (e.g. Rabbit)" 
          value={otherPet}
          onChange={(e) => setOtherPet(e.target.value)}
          style={{
            background: 'white', border: '2px solid transparent', outline: 'none',
            borderRadius: '20px', padding: '20px', fontSize: '16px', fontWeight: 700,
            width: '100%', marginTop: '16px', color: 'var(--text-dark)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.02)'
          }}
        />
      </div>

      <div className="buttons-group" style={{ paddingBottom: '20px', marginTop: '20px' }}>
        <button 
          className="btn" 
          onClick={() => navigateTo('location-permission')}
          disabled={!gender}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
