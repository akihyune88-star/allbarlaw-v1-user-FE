//* react core
import { useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { HeartIconSmall } from '../../assets/icons'
import { MAZE_COLOR, MAZE_FONT } from '../../constants'

const LikeBox = ({ isLiked, likesCount, id, likeSubmitHandler }) => {
  const toggleLike = async e => {
    e.stopPropagation()
    likeSubmitHandler(id)
  }
  return (
    <ContainerButton onClick={toggleLike}>
      <HeartIconSmall fill={isLiked ? MAZE_COLOR.MAIN_GREEN : 'none'} />
      <TextDiv style={{ color: MAZE_COLOR.MAIN_GREEN }}>{likesCount}</TextDiv>
    </ContainerButton>
  )
}

export default LikeBox

const ContainerButton = styled.button`
  display: flex;
  align-items: center;
`

const TextDiv = styled.div`
  ${MAZE_FONT.CAPTION_SM_12M}
  margin-left: 8px;
`
