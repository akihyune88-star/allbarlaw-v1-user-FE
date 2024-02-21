//* react core

//* external
import styled from 'styled-components'

//* internal
import { HeaderMenuItem } from '../atoms'

const HeaderMenuList = () => {
  const MENU = ['올바로 소개', '사례 찾기', '사례 모음', '사례 영상']

  return (
    <HeaderMenuListDiv>
      {MENU.map((menuitem, idx) => (
        <HeaderMenuItem key={idx} menuitem={menuitem} />
      ))}
    </HeaderMenuListDiv>
  )
}

export default HeaderMenuList

const HeaderMenuListDiv = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 40px;
`
