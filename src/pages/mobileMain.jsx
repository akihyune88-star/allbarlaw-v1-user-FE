//* react core
import { useState } from 'react'

//* external
import { useSnapshot } from 'valtio'

//* internal
import { MainGradient } from '../components/atoms'
import { LegalCase, MobileCategoryBox, RecomendationCase } from '../components/organisms'
import { VALTIO } from '../constants/valtio'

const MobileMain = () => {
  const { legalCases } = useSnapshot(VALTIO.RECOMMAND_CASE)
  const { videoCases } = useSnapshot(VALTIO.RECOMMAND_CASE)

  return (
    <div>
      <MainGradient />
      <MobileCategoryBox />
      <LegalCase
        caseInfo={'Allbarlaw Legal Case'}
        description={'올바로에서 엄선한 올바른 법률정보 사례'}
        list={legalCases}
      />
      <RecomendationCase />
      <LegalCase caseInfo={'Video Case'} description={'올바른 법률정보 사례 영상'} list={videoCases} isVideo />
    </div>
  )
}

export default MobileMain
