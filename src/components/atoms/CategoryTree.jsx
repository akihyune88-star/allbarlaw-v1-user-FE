//* react core

//* external
import { styled } from 'styled-components'
import { ChevronRightIcon } from '../../assets/icons'

//* internal
import { MAZE_FONT, MAZE_COLOR } from '../../constants'

const CategoryTree = ({ category, specificCategory }) => {
  return (
    <ContainerDiv>
      <span>{category}</span>
      <ChevronRightIcon width={15} height={7} />
      <p>{specificCategory}</p>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  ${MAZE_FONT.CAPTION_SM_12M};
  color: ${MAZE_COLOR.GREY500};
  display: flex;
  align-items: center;
  overflow-x: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  p {
    overflow-x: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`

export default CategoryTree
