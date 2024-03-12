//* react core

//* external

//* internal
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'

const HighlightSearchText = (searchValue, category) => {
  const parts = category.split(new RegExp(`(${searchValue})`, 'gi'))
  return (
    <span>
      {parts.map((part, index) => (
        <span
          key={index}
          style={{
            ...MAZE_FONT.CAPTION_LG_14M,
            fontWeight: part.toLowerCase() === searchValue.toLowerCase() && '700',
            color: part.toLowerCase() === searchValue.toLowerCase() && MAZE_COLOR.MAIN_GREEN,
          }}
        >
          {part}
        </span>
      ))}
    </span>
  )
}

export default HighlightSearchText
