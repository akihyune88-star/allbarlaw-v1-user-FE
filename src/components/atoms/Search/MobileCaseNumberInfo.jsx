//* react core

//* external
import styled from 'styled-components'

//* internal
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'

const MobileCaseNumberInfo = ({ caseName, caseNumber, isBorder = false }) => {
  return (
    <CaseNumberDiv $isBorder={isBorder}>
      {caseName} <span>{`${caseNumber}건`}</span>
    </CaseNumberDiv>
  )
}

export default MobileCaseNumberInfo

const CaseNumberDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16B}
  padding: 16px 24px;
  border-bottom: ${({ $isBorder }) => $isBorder && `1px solid ${MAZE_COLOR.GREY100}`};

  span {
    color: ${MAZE_COLOR.MAIN_GREEN};
  }
`
