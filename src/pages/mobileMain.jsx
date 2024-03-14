//* react core
import { useState } from 'react'

//* external
import { useSnapshot } from 'valtio'

//* internal
import { MainGradient } from '../components/atoms'
import { LegalCase, MobileCategoryBox, RecomendationCase } from '../components/organisms'
import { VALTIO } from '../constants/valtio'

const MobileMain = () => {
  const [selectedCategory, setSelectedCategory] = useState(VALTIO.CATEGOTY?.categories[0].categoryName)
  const [selectedSubCategory, setSelectedSubCategory] = useState('')
  const { legalCases } = useSnapshot(VALTIO.RECOMMAND_CASE)
  const { videoCases } = useSnapshot(VALTIO.RECOMMAND_CASE)

  const handleCategoryChange = category => {
    setSelectedCategory(category)
  }

  const handleSubCategoryChange = subCategoryIdx => {
    setSelectedSubCategory(subCategoryIdx)
  }

  return (
    <div>
      <MainGradient />
      <MobileCategoryBox
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        selectedSubCategory={selectedSubCategory}
        onSubCategoryChange={handleSubCategoryChange}
      />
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
