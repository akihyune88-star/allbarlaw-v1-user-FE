//* react core

//* external
import styled from 'styled-components'

//* internal
import { LogoBox, SearchInput } from '../atoms/index'
import { HeaderMenuList } from '../molecules/index'

const Header = () => {
  return (
    <HeaderDiv>
      <LeftWrapperDiv>
        <LogoBox />
        <HeaderMenuList />
      </LeftWrapperDiv>
      <SearchInput />
    </HeaderDiv>
  )
}

export default Header

const HeaderDiv = styled.div`
  width: 100%;
  /* height: 155px; */
  display: flex;
  padding: 32px 6%;
  justify-content: space-between;
  align-items: center;
`

const LeftWrapperDiv = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 80px;
`
