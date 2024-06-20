//* react core
import { useState } from 'react'

//* external
import { useSnapshot } from 'valtio'

//* internal
import { LegalCase, RecomendationCase, WebMainTop } from '../components/organisms'
import { VALTIO } from '../constants/valtio'

const WebMain = () => {
  const { videoCases } = useSnapshot(VALTIO.RECOMMAND_CASE)

  return (
    <div style={{ width: '100%' }}>
      <WebMainTop />
      <RecomendationCase />
      <LegalCase caseInfo={'변호사의 법률정보'} description={'Video Case'} list={videoCases} isVideo />
    </div>
  )
}

export default WebMain
