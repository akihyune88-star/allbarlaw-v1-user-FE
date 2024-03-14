//* react core
import { useState } from 'react'

//* external
import { useSnapshot } from 'valtio'

//* internal
import { LegalCase, RecomendationCase, WebMainTop } from '../components/organisms'
import { VALTIO } from '../constants/valtio'

const WebMain = () => {
  const [selectedCategory, setSelectedCategory] = useState(VALTIO.CATEGOTY?.categories[0].categoryName)
  const [selectedSubCategory, setSelectedSubCategory] = useState('')
  const { videoCases } = useSnapshot(VALTIO.RECOMMAND_CASE)

  const handleCategoryChange = category => {
    setSelectedCategory(category)
  }

  const handleSubCategoryChange = subCategoryIdx => {
    setSelectedSubCategory(subCategoryIdx)
  }

  return (
    <div style={{ width: '100%' }}>
      <WebMainTop
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        selectedSubCategory={selectedSubCategory}
        onSubCategoryChange={handleSubCategoryChange}
      />
      <RecomendationCase />
      <LegalCase caseInfo={'Video Case'} description={'올바른 법률정보 사례 영상'} list={videoCases} isVideo />
    </div>
  )
}

export default WebMain
