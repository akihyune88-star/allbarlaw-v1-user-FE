//* react core

//* external
import styled from 'styled-components'

//* internal
import { AllBarLawLogo } from '../../assets/icons/index'
import { MAZE_FONT, MAZE_COLOR } from '../../constants/index'

const LogoBox = () => {
  return (
    <LogoDiv>
      <AllBarLawLogo />
      <p style={{ ...MAZE_FONT.HEADING_SM_20M, color: MAZE_COLOR.GREY500, margin: 0, paddingTop: '4px' }}>
        당신의 억울함, 올바로!
      </p>
    </LogoDiv>
  )
}

export default LogoBox

const LogoDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`
