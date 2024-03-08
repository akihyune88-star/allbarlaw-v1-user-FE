//* react core

//* external

//* internal
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'

const HeaderMenuItem = ({ itemName, selected, onClick }) => {
  return (
    <div style={{ cursor: 'pointer' }} onClick={onClick}>
      <p
        style={{
          ...(selected ? MAZE_FONT.BODY_SM_16B : MAZE_FONT.BODY_SM_16M),
          color: `${selected ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.BLACK}`,
        }}
      >
        {itemName}
      </p>
    </div>
  )
}

export default HeaderMenuItem
