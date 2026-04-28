import { AnimatePresence, motion } from 'framer-motion';
import { useAppContext } from './context/AppContext';

import LandingScreen from './components/LandingScreen';
import PhoneScreen from './components/PhoneScreen';
import GenderPetScreen from './components/GenderPetScreen';
import LocationPermissionScreen from './components/LocationPermissionScreen';
import MapSelectionScreen from './components/MapSelectionScreen';
import RideOptionsScreen from './components/RideOptionsScreen';
import FindingDriverScreen from './components/FindingDriverScreen';
import ActiveRideScreen from './components/ActiveRideScreen';

const slideVariants = {
  initial: { x: '100%', opacity: 1 },
  in: { x: 0, opacity: 1 },
  out: { x: '-20%', opacity: 0 }
};

const pageTransition = {
  type: 'tween',
  ease: [0.4, 0, 0.2, 1],
  duration: 0.4
};

function App() {
  const { currentScreen } = useAppContext();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'landing': return <LandingScreen />;
      case 'phone': return <PhoneScreen />;
      case 'gender-pet': return <GenderPetScreen />;
      case 'location-permission': return <LocationPermissionScreen />;
      case 'map-selection': return <MapSelectionScreen />;
      case 'ride-options': return <RideOptionsScreen />;
      case 'finding-driver': return <FindingDriverScreen />;
      case 'active-ride': return <ActiveRideScreen />;
      default: return <LandingScreen />;
    }
  };

  return (
    <div className="app-container">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.div
          key={currentScreen}
          initial="initial"
          animate="in"
          exit="out"
          variants={slideVariants}
          transition={pageTransition}
          style={{ width: '100%', height: '100%', overflowY: 'auto' }}
          className="hide-scroll"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;
