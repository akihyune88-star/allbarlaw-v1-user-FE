//* react core

//* external
import styled from 'styled-components'

//* internal
import MazeButton from '../../atoms/Button'
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'

const CategoryBox = () => {
  return (
    <ContainerDiv>
      <div style={{ ...MAZE_FONT.CAPTION_SM_12B, fontWeight: 700 }}>전체보기</div>
      <MazeButton selected>분야 선택</MazeButton>
    </ContainerDiv>
  )
}

export default CategoryBox

const ContainerDiv = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  border-bottom: 1px solid ${MAZE_COLOR.GREY50};
`
