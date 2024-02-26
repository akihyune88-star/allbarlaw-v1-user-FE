//* react core

//* external

//* internal
import styled from 'styled-components'
import { BREAK_POINT, MAZE_COLOR } from '../../../constants'

const HeaderMenuItem = ({ itemName, selected, onClick }) => {
  return (
    <div style={{ cursor: 'pointer' }} onClick={onClick}>
      <ItemP
        style={{
          fontWeight: `${selected ? 700 : 500}`,
          color: `${selected || itemName === '사례 찾기' ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.BLACK}`,
        }}
      >
        {itemName}
      </ItemP>
    </div>
  )
}

export default HeaderMenuItem

const ItemP = styled.p`
  font-family: Pretendard;
  font-size: 20px;

  @media (max-width: ${BREAK_POINT.PC_1280}px) {
    font-size: 16px;
  }
`
