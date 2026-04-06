import React from 'react';
import PermitPageWrapper from './common/PermitPage';
import ImprovedPermitTable from './improved/ImprovedPermitTable';

const TreeCuttingPermitsPage = () => (
  <PermitPageWrapper>
    <ImprovedPermitTable permitType="ETCP" />
  </PermitPageWrapper>
);

export default TreeCuttingPermitsPage;
