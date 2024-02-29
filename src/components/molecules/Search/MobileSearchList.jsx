//* react core

//* external
import styled from 'styled-components'
import { MAZE_FONT } from '../../../constants'

//* internal

const MobileSearchList = () => {
  return (
    <ContainerDiv>
      {RESULT_LITS.map((item, index) => (
        <ItemDiv key={index}>{item}</ItemDiv>
      ))}
    </ContainerDiv>
  )
}

export default MobileSearchList

const ContainerDiv = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100vh;
  overflow-y: scroll;
`

const ItemDiv = styled.div`
  width: 100%;
  ${MAZE_FONT.CAPTION_LG_14M}
  padding: 12px 0px 12px 24px;
`

const RESULT_LITS = ['기타 재산범죄', '재개발/재건축', '지식재산권/엔터', '채무불이행자명부등재']
