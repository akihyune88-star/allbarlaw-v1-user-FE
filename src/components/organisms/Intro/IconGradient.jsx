//* react core

//* external
import styled from 'styled-components'

//* internal
import { useMediaQuery } from '../../../hooks'
import { AllBarLawLogoWhiteBig, AllBarLawLogoWhiteSmall } from '../../../assets/icons'
import { MEDIA_QUERY } from '../../../constants'

const IconGradient = () => {
  const { isMobile } = useMediaQuery()

  return <ContainerDiv>{isMobile ? <AllBarLawLogoWhiteSmall /> : <AllBarLawLogoWhiteBig />}</ContainerDiv>
}

export default IconGradient

const ContainerDiv = styled.div`
  background: linear-gradient(to right, #15bdc8, #86e983);
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 66px 0px;

  ${MEDIA_QUERY.mobile} {
    padding: 31.75px 0px;
  }
`
