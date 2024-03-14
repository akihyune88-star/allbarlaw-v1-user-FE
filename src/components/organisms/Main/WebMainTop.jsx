//* react core
import { useState } from 'react'

//* external
import { useSnapshot } from 'valtio'

//* internal
import { MainGradient } from '../../atoms'
import WebCategoryBox from './WebCategoryBox'
import LegalCase from './LegalCase'
import { VALTIO } from '../../../constants/valtio'

const WebMainTop = ({ selectedCategory, onCategoryChange, selectedSubCategory, onSubCategoryChange }) => {
  const [categoryBoxHeight, setCategoryBoxHeight] = useState(561)
  const { legalCases } = useSnapshot(VALTIO.RECOMMAND_CASE)

  const handleBoxHeightChange = height => {
    setCategoryBoxHeight(height)
  }

  return (
    <div style={{ position: 'relative' }}>
      <MainGradient />
      <WebCategoryBox
        selectedCategory={selectedCategory}
        onCategoryChange={onCategoryChange}
        selectedSubCategory={selectedSubCategory}
        onSubCategoryChange={onSubCategoryChange}
        onBoxHeightChange={handleBoxHeightChange}
      />
      <LegalCase
        categoryBoxHeight={categoryBoxHeight}
        caseInfo={'Allbarlaw Legal Case'}
        description={'올바로에서 엄선한 올바른 법률정보 사례'}
        list={legalCases}
      />
    </div>
  )
}

export default WebMainTop
