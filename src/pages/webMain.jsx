//* react core
import { useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { MainGradient } from '../components/atoms'
import { LegalCase, WebCategoryBox } from '../components/organisms'

const WebMain = () => {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedSubCategory, setSelectedSubCategory] = useState(-1)

  const handleCategoryChange = category => {
    setSelectedCategory(category)
  }

  const handleSubCategoryChange = subCategoryIdx => {
    setSelectedSubCategory(subCategoryIdx)
  }

  return (
    <div style={{ width: '100%' }}>
      <div style={{ position: 'relative' }}>
        <MainGradient />
        <WebCategoryBox
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          selectedSubCategory={selectedSubCategory}
          onSubCategoryChange={handleSubCategoryChange}
        />
        <LegalCase />
      </div>
    </div>
  )
}

export default WebMain
