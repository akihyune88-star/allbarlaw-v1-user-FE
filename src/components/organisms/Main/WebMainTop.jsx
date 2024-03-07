//* react core
import { useState } from 'react'

//* external

//* internal
import { MainGradient } from '../../atoms'
import WebCategoryBox from './WebCategoryBox'
import LegalCase from './LegalCase'

const WebMainTop = ({ selectedCategory, onCategoryChange, selectedSubCategory, onSubCategoryChange, list }) => {
  const [categoryBoxHeight, setCategoryBoxHeight] = useState(561)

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
        list={list}
        isMobile={false}
      />
    </div>
  )
}

export default WebMainTop
