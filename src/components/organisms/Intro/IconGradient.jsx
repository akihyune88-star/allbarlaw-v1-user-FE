//* react core

//* external
import styled from 'styled-components'

//* internal
import { useMediaQuery } from '../../../hooks'
import { AllBarLawLogoMid } from '../../../assets/icons'
import { MAZE_COLOR, MEDIA_QUERY } from '../../../constants'

const IconGradient = () => {
  const { isMobile } = useMediaQuery()

  return (
    <ContainerDiv>
      <AllBarLawLogoMid width={isMobile ? 102 : 295} height={isMobile ? 36 : 107} color={MAZE_COLOR.WHITE} />
    </ContainerDiv>
  )
}

export default IconGradient

const ContainerDiv = styled.div`
  background: linear-gradient(to right, #15bdc8, #86e983);
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 154px 0px 66px 0px;

  ${MEDIA_QUERY.mobile} {
    padding: 140px 0px 31.75px;
  }
`
