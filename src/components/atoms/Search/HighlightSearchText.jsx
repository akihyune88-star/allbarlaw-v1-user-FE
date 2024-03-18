//* react core

//* external

//* internal
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'

const HighlightSearchText = (searchValue, target, font) => {
  const parts = target.split(new RegExp(`(${searchValue})`, 'gi'))

  return (
    <span>
      {parts.map((part, index) => (
        <span
          key={index}
          style={{
            ...font,
            fontWeight: part === searchValue && '700',
            color: part === searchValue && MAZE_COLOR.MAIN_GREEN,
          }}
        >
          {part}
        </span>
      ))}
    </span>
  )
}

export default HighlightSearchText
