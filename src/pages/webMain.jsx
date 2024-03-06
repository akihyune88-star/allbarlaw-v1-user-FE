//* react core
import { useState } from 'react'

//* external

//* internal
import { WebMainTop } from '../components/organisms'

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
      <WebMainTop
        selectedCategory={selectedCategory}
        handleCategoryChange={handleCategoryChange}
        selectedSubCategory={selectedSubCategory}
        handleSubCategoryChange={handleSubCategoryChange}
      />
    </div>
  )
}

export default WebMain
