//* react core

//* external
import styled from 'styled-components'

//* internal
import { AllBarLawLogo } from '../../assets/icons/index'
import { MAZE_FONT, MAZE_COLOR } from '../../constants/index'

const LogoBox = () => {
  return (
    <LogoDiv>
      <div>
        <AllBarLawLogo />
      </div>
      <p style={{ ...MAZE_FONT.HEADING_SM_20M, color: MAZE_COLOR.GREY500, lineHeight: 0 }}>당신의 억울함, 올바로!</p>
    </LogoDiv>
  )
}

export default LogoBox

const LogoDiv = styled.div`
  display: flex;
  height: 91px;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
`
