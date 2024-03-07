//* react core
import { useState } from 'react'

//* external

//* internal
import { WebMainTop } from '../components/organisms'
import { CATEGORY } from '../constants'

const WebMain = () => {
  const [selectedCategory, setSelectedCategory] = useState(CATEGORY[0].category)
  const [selectedSubCategory, setSelectedSubCategory] = useState('')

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
