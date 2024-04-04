//* react core

//* external
import { styled } from 'styled-components'
import { ChevronRightIcon } from '../../assets/icons'

//* internal
import { MAZE_FONT, MAZE_COLOR, MEDIA_QUERY } from '../../constants'

const CategoryTree = ({ category, specificCategory }) => {
  return (
    <ContainerDiv>
      <span>{category}</span>
      <ChevronRightIcon width={20} height={10} />
      <p>{specificCategory}</p>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16M};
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

  ${MEDIA_QUERY.mobile} {
    font-size: 14px;
  }
`

export default CategoryTree
