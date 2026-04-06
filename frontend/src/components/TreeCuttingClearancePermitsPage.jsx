import React from 'react';
import PermitPageWrapper from './common/PermitPage';
import ImprovedPermitTable from './improved/ImprovedPermitTable';

const TreeCuttingClearancePermitsPage = () => (
  <PermitPageWrapper>
    <ImprovedPermitTable permitType="TCC" />
  </PermitPageWrapper>
);

export default TreeCuttingClearancePermitsPage;
