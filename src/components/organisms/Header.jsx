//* react core

//* external
import styled from 'styled-components'

//* internal
import { LogoBox } from '../atoms'

const Header = () => {
  return (
    <HeaderDiv>
      <LogoBox />
    </HeaderDiv>
  )
}

export default Header

const HeaderDiv = styled.div`
  width: 100%;
  padding: 32px 6%;
  display: flex;
  justify-content: space-between;
  align-items: center;
`
