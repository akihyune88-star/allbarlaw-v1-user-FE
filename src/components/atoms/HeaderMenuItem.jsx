//* react core

//* external

//* internal
import { MAZE_FONT, MAZE_COLOR } from '../../constants/index'

const HeaderMenuItem = ({ itemName, selected, onClick }) => {
  return (
    <div style={{ cursor: 'pointer' }} onClick={onClick}>
      <p
        style={{
          ...MAZE_FONT.HEADING_SM_20M,
          fontWeight: `${selected ? 700 : 500}`,
          color: `${selected || itemName === '사례 찾기' ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.BLACK}`,
        }}
      >
        {itemName}
      </p>
    </div>
  )
}

export default HeaderMenuItem
