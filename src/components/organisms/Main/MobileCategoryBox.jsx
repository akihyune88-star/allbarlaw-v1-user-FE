//* react core

//* external
import styled from 'styled-components'

//* internal
import { MAZE_COLOR } from '../../../constants'
import { InfoTextBox } from '../../atoms'
import { MobileCategoryGrid } from '../../molecules'

const MobileCategoryBox = ({ selectedCategory, onCategoryChange, selectedSubCategory, onSubCategoryChange }) => {
  return (
    <ContainerDiv>
      <InfoTextBox
        color={MAZE_COLOR.BLACK}
        caseInfo={'All in Allbarlaw'}
        description={'어떤 사례를 찾으시나요?'}
        style={{ marginBottom: '24px' }}
        isMobile
      />
      <MobileCategoryGrid
        selectedCategory={selectedCategory}
        onCategoryChange={onCategoryChange}
        selectedSubCategory={selectedSubCategory}
        onSubCategoryChange={onSubCategoryChange}
        isMobile
      />
    </ContainerDiv>
  )
}

export default MobileCategoryBox

const ContainerDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 24px;
`
