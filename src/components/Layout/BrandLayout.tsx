import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import {
  subbrandConfigs,
  type SubbrandKey,
} from '../../config/subbrandConfigs';

import AshHeader from '../Header/AshDesign/Header';
import AshFooter from '../Footer/AshDesign/Footer';
import GameHiveHeader from '../Header/GameHive/Header';
import GameHiveFooter from '../Footer/GameHive/Footer';
import LoliwareHeader from '../Header/Loliware/Header';
import LoliwareFooter from '../Footer/Loliware/Footer';
import CooHeader from '../Header/Coo/Header';
import CooFooter from '../Footer/Coo/Footer';

const BrandLayout: React.FC = () => {
  const { pathname } = useLocation();
  const firstSegment = pathname.split('/').filter(Boolean)[0] ?? '';
  const subbrand: SubbrandKey = (firstSegment in subbrandConfigs)
    ? firstSegment as SubbrandKey
    : 'ah';

  const config = subbrandConfigs[subbrand];
  const basePath = subbrand === 'ah' ? '' : `/${subbrand}`;

  const HeaderComponent =
    subbrand === 'gamehive'
      ? GameHiveHeader
      : subbrand === 'loliware'
      ? LoliwareHeader
      : subbrand === 'coo'
      ? CooHeader
      : AshHeader;

  const FooterComponent =
    subbrand === 'gamehive'
      ? GameHiveFooter
      : subbrand === 'loliware'
      ? LoliwareFooter
      : subbrand === 'coo'
      ? CooFooter
      : AshFooter;

  return (
    <div className="layout">
      <HeaderComponent
        brandName={config.name}
        basePath={basePath}
        navItems={config.navItems}
      />

      <main className="content">
        <Outlet />
      </main>

      <FooterComponent />
    </div>
  );
};

export default BrandLayout;
