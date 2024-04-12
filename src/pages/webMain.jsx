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
      <LegalCase caseInfo={'Video Case'} description={'올바른 법률정보 사례 영상'} list={videoCases} isVideo />
    </div>
  )
}

export default WebMain
