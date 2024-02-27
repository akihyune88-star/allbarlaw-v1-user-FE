//* react core

//* external
import styled from 'styled-components'

//* internal
import { CategoryBox, MainBackgroundMobile, SortBox } from '../../atoms'
import { CardList } from '../../molecules'

const MainMobile = () => {
  return (
    <ContainerDiv>
      <MainBackgroundMobile />
      <CategoryBox />
      <SortBox />
      <CardList />
    </ContainerDiv>
  )
}

export default MainMobile

const ContainerDiv = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow-y: scroll;
`
