//* react core

//* external
import styled from 'styled-components'

//* internal
import { LogoBox } from '../atoms'
import { HeaderMenuList } from '../molecules/index'

const Header = () => {
  return (
    <HeaderDiv>
      <LeftWrapperDiv>
        <LogoBox />
        <HeaderMenuList />
      </LeftWrapperDiv>
    </HeaderDiv>
  )
}

export default Header

const HeaderDiv = styled.div`
  width: 100%;
  padding: 32px 6%;
  display: flex;
  /* justify-content: space-between; */
  align-items: center;
`

const LeftWrapperDiv = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 80px;
`
