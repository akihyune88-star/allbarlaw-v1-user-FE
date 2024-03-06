//* react core
import { useState } from 'react'

//* external

//* internal
import { MainGradient } from '../../atoms'
import WebCategoryBox from './WebCategoryBox'
import LegalCase from './LegalCase'

const WebMainTop = ({ selectedCategory, handleCategoryChange, selectedSubCategory, handleSubCategoryChange }) => {
  const [categoryBoxHeight, setCategoryBoxHeight] = useState(561)

  const handleBoxHeightChange = height => {
    setCategoryBoxHeight(height)
  }

  return (
    <div style={{ position: 'relative' }}>
      <MainGradient />
      <WebCategoryBox
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        selectedSubCategory={selectedSubCategory}
        onSubCategoryChange={handleSubCategoryChange}
        onBoxHeightChange={handleBoxHeightChange}
      />
      <LegalCase categoryBoxHeight={categoryBoxHeight} />
    </div>
  )
}

export default WebMainTop
