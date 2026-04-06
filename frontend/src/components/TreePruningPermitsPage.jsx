import React from 'react';
import PermitPageWrapper from './common/PermitPage';
import ImprovedPermitTable from './improved/ImprovedPermitTable';

const TreePruningPermitsPage = () => (
  <PermitPageWrapper>
    <ImprovedPermitTable permitType="TP" />
  </PermitPageWrapper>
);

export default TreePruningPermitsPage;
