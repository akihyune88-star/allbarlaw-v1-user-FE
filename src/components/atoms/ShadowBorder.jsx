import React from 'react'
import { styled } from 'styled-components'
import { MAZE_COLOR } from '../../constants'

const ShadowBorder = ({ numb, children, style }) => {
  console.log('numb', numb)
  console.log('style', style)
  return <ContainerDiv style={style}>{children}</ContainerDiv>
}

const ContainerDiv = styled.div`
  border-radius: 16px;
  box-shadow:
    0px 0px 4px rgba(0, 0, 0, 0.1),
    0px 4px 6px rgba(0, 0, 0, 0.12);
  overflow: hidden;
  background-color: ${MAZE_COLOR.WHITE};
`

export default ShadowBorder
