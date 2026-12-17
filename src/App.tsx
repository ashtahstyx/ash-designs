import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import BrandLayout from './components/Layout/BrandLayout';

import Home from './pages/Home/Home';
import About from './pages/About/About';
// import GardenParty from './pages/GardenParty/GardenParty';

{
  /* Loliware */
}
import Loliware from './pages/Loliware/Loliware';
import LoliwareWeb from './pages/Loliware/LoliwareWeb';
import LoliwareBrand from './pages/Loliware/LoliwareBrand';
import LoliwareProcess from './pages/Loliware/LoliwareProcess';

{
  /* Coo */
}
import Coo from './pages/Coo/Coo';
import CooBrand from './pages/Coo/CooBrand';
import CooTesting from './pages/Coo/CooTesting';

{
  /* GameHive */
}
import GameHiveMain from './pages/GameHive/GameHiveMain';
// import GameHiveInfo from './pages/GameHive/GameHiveInfo';

const App: React.FC = () => {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '');

  return (
    <Router basename={basename}>
      <Routes>
        {/* Ash main portfolio — root level, no subbrand prefix */}
        <Route element={<BrandLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>

        {/* Loliware subpages */}
        <Route path="loliware/*" element={<BrandLayout />}>
          <Route path="info" element={<Loliware />} />
          <Route path="web" element={<LoliwareWeb />} />
          <Route path="brand" element={<LoliwareBrand />} />
          <Route path="process" element={<LoliwareProcess />} />
          <Route path="*" element={<Navigate to="." replace />} />
        </Route>

        {/* GameHive subpages */}
        <Route path="gamehive/*" element={<BrandLayout />}>
          <Route path="app" element={<GameHiveMain />} />
          <Route path="*" element={<Navigate to="." replace />} />
        </Route>

        {/* Coo subpages */}
        <Route path="coo/*" element={<BrandLayout />}>
          <Route path="coo-about" element={<Coo />} />
          <Route path="coo-brand" element={<CooBrand />} />
          <Route path="coo-process" element={<CooTesting />} />
          <Route path="*" element={<Navigate to="." replace />} />
        </Route>

        {/* Global fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
