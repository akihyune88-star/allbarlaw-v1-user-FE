//* react core

//* external

//* internal
import { MAZE_FONT, MAZE_COLOR } from '../../constants/index'

const HeaderMenuItem = ({ menuitem }) => {
  return <p style={{ ...MAZE_FONT.HEADING_SM_20M, fontWeight: 500 }}>{menuitem}</p>
}

export default HeaderMenuItem
