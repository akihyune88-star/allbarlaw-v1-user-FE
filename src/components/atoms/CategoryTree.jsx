//* react core

//* external
import { ChevronRightIcon } from '../../assets/icons'

//* internal
import { MAZE_FONT, MAZE_COLOR } from '../../constants'

const CategoryTree = ({ category, specificCategory }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <div style={{ ...MAZE_FONT.CAPTION_SM_12M, color: MAZE_COLOR.GREY500 }}>{category}</div>
      <ChevronRightIcon />
      <div style={{ ...MAZE_FONT.CAPTION_SM_12M, color: MAZE_COLOR.GREY500 }}>{specificCategory}</div>
    </div>
  )
}

export default CategoryTree
