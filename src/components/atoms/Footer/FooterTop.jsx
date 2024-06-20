//* react core

//* external
import styled, { css } from 'styled-components'

//* internal
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'
import { AllBarLawIcon } from '../../../assets/icons'
import { BREAK_POINT } from '../../../constants'

const CompanyInfoBox = () => {
  return (
    <ContainerDiv>
      <IconWrapperDiv>
        <CompanyNameP>(주)올바로</CompanyNameP>
      </IconWrapperDiv>
      <CompanyInfoP>당신의 법률문제</CompanyInfoP>
    </ContainerDiv>
  )
}

export default CompanyInfoBox

const ContainerDiv = styled.div`
  margin-bottom: 52px;
  display: flex;
  align-items: center;
  margin-bottom: 12px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    flex-direction: column;
    margin-bottom: 40px;
    align-items: flex-start;
  }
`

const CompanyInfoDiv = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 12px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    flex-direction: column;
    margin-bottom: 8px;
    align-items: flex-start;
  }
`

const IconWrapperDiv = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-right: 38px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    gap: 7px;
  }
`

const StyledIconWrapper = styled.div`
  svg {
    width: 48px;
    height: 48px;

    @media (max-width: ${BREAK_POINT.MOBILE}px) {
      width: 24.72px;
      height: 24.72px;
    }
  }
`

const StyledResponsiveAllBarLawIcon = styled(AllBarLawIcon)`
  display: flex;
  align-items: center;
  justify-content: center;

  ${props => css`
    width: ${props.width}px;
    height: ${props.height}px;

    @media (max-width: ${BREAK_POINT.MOBILE}px) {
      width: ${props.mobileWidth}px;
      height: ${props.mobileHeight}px;
    }
  `}
`

const CompanyNameP = styled.p`
  ${MAZE_FONT.TITLE_SM_30B}
  color: ${MAZE_COLOR.WHITE};

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    font-size: 16px;
  }
`

const CompanyInfoP = styled.p`
  ${MAZE_FONT.HEADING_LG_24M}
  color: ${MAZE_COLOR.WHITE};

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    font-size: 14px;
    margin-top: 8px;
  }
`
const IntroP = styled.p`
  ${MAZE_FONT.HEADING_LG_24M}
  color: ${MAZE_COLOR.WHITE};
  margin: 0;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    font-size: 12px;
  }
`
