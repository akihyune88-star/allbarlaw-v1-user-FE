import React from 'react'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../constants'

const Sympathy = ({ likesCount, style }) => {
  return (
    <ContainerDiv style={style}>
      <span>공감</span>
      <span>{likesCount}</span>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  ${MAZE_FONT.BODY_LG_18B};
  color: ${MAZE_COLOR.MAIN_GREEN};
  display: flex;
  gap: 8px;
  white-space: nowrap;

  ${MEDIA_QUERY.mobile} {
    font-size: 14px;
    gap: 4px;
  }
`

export default Sympathy
