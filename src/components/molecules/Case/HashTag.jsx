import React, { useState } from 'react'

//* external
import { styled } from 'styled-components'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { useParamValtio } from '../../../hooks'
import _ from 'lodash'

const HashTag = () => {
  const { tags } = useParamValtio()
  // const [otherTags, setOtherTags] = useState()

  const tagList = tags.map(tag => `#${tag}`).join('    ')

  return (
    <div>
      {!_.isEmpty(tags) && (
        <TagWrapDiv>
          {/* {tags.map((item, i) => (
            <p key={item}>#{item}</p>
          ))} */}
          <p>{tagList}</p>
          <button>더보기 (이 부분은 추후 수정예정입니다!)</button>
        </TagWrapDiv>
      )}
    </div>
  )
}

const TagWrapDiv = styled.div`
  ${MAZE_FONT.CAPTION_LG_14R};
  /* display: flex;
  flex-wrap: wrap; */
  padding: 20px 24px;
  background: rgba(8, 172, 4, 0.05);
  /* gap: 10px; */
  color: ${MAZE_COLOR.MAIN_GREEN};
  border-radius: 8px;

  p {
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    white-space: pre-wrap;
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
