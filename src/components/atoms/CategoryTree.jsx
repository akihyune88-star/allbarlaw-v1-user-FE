//* react core

//* external
import { styled } from 'styled-components'
import { ChevronRightIcon } from '../../assets/icons'

//* internal
import { MAZE_FONT, MAZE_COLOR, MEDIA_QUERY } from '../../constants'

const CategoryTree = ({ category, specificCategory }) => {
  return (
    <ContainerDiv>
      {category}
      <ChevronRightIcon width={20} height={10} />
      {specificCategory}
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16M};
  color: ${MAZE_COLOR.GREY500};
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  word-break: break-all;

  ${MEDIA_QUERY.mobile} {
    font-size: 14px;
  }
`

export default CategoryTree
