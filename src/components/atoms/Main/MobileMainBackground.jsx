//* react core
import React from 'react'

//* external
import styled from 'styled-components'

//* internal
import { MainBackground } from '../../../assets/images'
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'

const MobileMainBackground = () => {
  return (
    <ContainerDiv>
      <ImageDiv style={{ ...MAZE_FONT.BODY_SM_16M, color: MAZE_COLOR.WHITE }}>정제된 법률정보 사례 찾기</ImageDiv>
    </ContainerDiv>
  )
}

export default MobileMainBackground

const ContainerDiv = styled.div`
  width: 100%;
`

const ImageDiv = styled.div`
  width: 100%;
  height: 100px;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
  background-image: url(${MainBackground});
  background-size: cover;
  background-repeat: no-repeat;
`
