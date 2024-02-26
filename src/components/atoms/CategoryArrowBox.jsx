//* react core

//* external
import styled from 'styled-components'
import { ChevronRightIcon } from '../../assets/icons'

//* internal
import { MAZE_FONT, MAZE_COLOR } from '../../constants'

const CategoryArrowBox = ({ category, specificCategory }) => {
  return (
    <ContainerDiv>
      <div style={{ ...MAZE_FONT.CAPTION_SM_12M, color: MAZE_COLOR.GREY500 }}>{category}</div>
      <ChevronRightIcon />
      <div style={{ ...MAZE_FONT.CAPTION_SM_12M, color: MAZE_COLOR.GREY500 }}>{specificCategory}</div>
    </ContainerDiv>
  )
}

export default CategoryArrowBox

const ContainerDiv = styled.div`
  display: flex;
  align-items: center;
`
