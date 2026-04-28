import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [currentScreen, setCurrentScreen] = useState('landing');
  
  // User Data State
  const [phoneNumber, setPhoneNumber] = useState('');
  const [gender, setGender] = useState('');
  const [pets, setPets] = useState([]);
  const [otherPet, setOtherPet] = useState('');
  
  // Booking State
  const [pickupLocation, setPickupLocation] = useState(null);
  const [dropoffLocation, setDropoffLocation] = useState(null);
  const [selectedRide, setSelectedRide] = useState(null);

  const navigateTo = (screen) => {
    setCurrentScreen(screen);
  };

  const togglePet = (petType) => {
    setPets(prev => 
      prev.includes(petType) 
        ? prev.filter(p => p !== petType) 
        : [...prev, petType]
    );
  };

  const value = {
    currentScreen,
    navigateTo,
    
    phoneNumber, setPhoneNumber,
    gender, setGender,
    pets, togglePet,
    otherPet, setOtherPet,
    
    pickupLocation, setPickupLocation,
    dropoffLocation, setDropoffLocation,
    selectedRide, setSelectedRide
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
