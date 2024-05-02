//* react core

//* external

//* internal
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'

const HeaderMenuItem = ({ itemName, selected, onClick, isScroll }) => {
  return (
    <div style={{ cursor: 'pointer' }} onClick={onClick}>
      <p
        style={{
          padding: '13px 24px',
          ...(selected ? MAZE_FONT.BODY_LG_18B : MAZE_FONT.BODY_LG_18R),
          color: `${!isScroll ? MAZE_COLOR.WHITE : selected ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.BLACK}`,
        }}
      >
        {itemName}
      </p>
    </div>
  )
}

export default HeaderMenuItem
