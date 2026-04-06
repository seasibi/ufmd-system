import React from 'react';
import PermitPageWrapper from './common/PermitPage';
import ImprovedPermitTable from './improved/ImprovedPermitTable';

const TreeRetrievalPermitsPage = () => (
  <PermitPageWrapper>
    <ImprovedPermitTable permitType="RP" />
  </PermitPageWrapper>
);

export default TreeRetrievalPermitsPage;
