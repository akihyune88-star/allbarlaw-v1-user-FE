//* react core

//* external
import styled from 'styled-components'

//* internal
import { MAZE_COLOR } from '../../../constants'
import { WebCategoryGrid, WebSubCategory } from '../../molecules'

const WebCategoryBox = ({ selectedCategory, onCategoryChange, selectedSubCategory, onSubCategoryChange }) => {
  return (
    <ContainerDiv>
      <WebCategoryGrid selectedCategory={selectedCategory} onCategoryChange={onCategoryChange} />
      <Hr />
      <WebSubCategory
        selectedCategory={selectedCategory}
        selectedSubCategory={selectedSubCategory}
        onSubCategoryChange={onSubCategoryChange}
      />
    </ContainerDiv>
  )
}

export default WebCategoryBox

const ContainerDiv = styled.div`
  width: calc(100% - 208px);
  background-color: ${MAZE_COLOR.WHITE};
  position: absolute;
  top: 210px;
  left: 104px;
  padding: 40px 80px 60px 80px;
  border-radius: 32px;
  box-shadow:
    0px 0px 4px rgba(0, 0, 0, 0.1),
    0px 4px 6px rgba(0, 0, 0, 0.12);
`

const Hr = styled.hr`
  border: none;
  border-bottom: 1px solid ${MAZE_COLOR.GREY100};
  margin: 40px 0px;
`
