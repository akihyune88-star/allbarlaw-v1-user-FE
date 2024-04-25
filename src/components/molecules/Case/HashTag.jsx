//* react core
import { useEffect, useState } from 'react'

//* external
import { styled } from 'styled-components'
import _ from 'lodash'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { useMediaQuery, useParamValtio } from '../../../hooks'

const HashTag = ({ tags }) => {
  const [isSlice, setIsSlice] = useState(false)
  const { isMobile } = useMediaQuery()

  const stringTagList = tags.map(tag => `#${tag}`).join('')
  const tagList = stringTagList.slice(0, 160).split('#')
  const newTagList = tagList.slice(1, tagList.length - 1)

  const handleSlice = () => {
    setIsSlice(!isSlice)
  }

  useEffect(() => {
    if (stringTagList.length > 160) {
      setIsSlice(true)
    }
  }, [stringTagList])

  return (
    <div>
      {!_.isEmpty(tags) && (
        <TagWrapDiv>
          {(isSlice ? newTagList : tags).map((item, idx) => (
            <p key={idx}>#{item}</p>
          ))}
          {!isMobile && isSlice ? (
            <div>
              <span>...</span>
              <button onClick={handleSlice}>더보기</button>
            </div>
          ) : (
            <div style={{ marginLeft: 'auto' }}>
              <button onClick={handleSlice}>닫기</button>
            </div>
          )}
        </TagWrapDiv>
      )}
    </div>
  )
}

const TagWrapDiv = styled.div`
  ${MAZE_FONT.CAPTION_LG_14R};
  display: flex;
  flex-wrap: wrap;
  padding: 20px 24px;
  background: rgba(8, 172, 4, 0.05);
  gap: 10px;
  color: ${MAZE_COLOR.MAIN_GREEN};
  border-radius: 8px;

  div {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
  }

  button {
    color: ${MAZE_COLOR.MAIN_GREEN};
  }

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
    flex-wrap: nowrap;
    overflow-x: scroll;
    white-space: nowrap;
    border-radius: 0px;
    padding: 12px 24px;
  }
`

export default HashTag
