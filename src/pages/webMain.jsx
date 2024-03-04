//* react core
import { useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { MainGradient } from '../components/atoms'
import { WebCategoryBox } from '../components/organisms'

const WebMain = () => {
  const [selectedCategory, setSelectedCategory] = useState({ category: '', subCategories: -1 })

  const handleCategoryChange = (category, idx) => {
    setSelectedCategory({ category, subCategories: idx })
  }

  return (
    <div style={{ width: '100%' }}>
      <div style={{ position: 'relative' }}>
        <MainGradient />
        <WebCategoryBox selectedCategory={selectedCategory} />
      </div>
    </div>
  )
}

export default WebMain
