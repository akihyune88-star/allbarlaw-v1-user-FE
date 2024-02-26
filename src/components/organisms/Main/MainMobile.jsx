//* react core

//* external
import styled from 'styled-components'

//* internal
import { CategoryBox, MainBackgroundMobile, SortBox } from '../../atoms'
import MazeButton from '../../atoms/Button'
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'
import BlogList from '../BlogList'

const MainMobile = () => {
  return (
    <ContainerDiv>
      <MainBackgroundMobile />
      <CategoryBox />
      <SortBox />
      <BlogList />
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
`
