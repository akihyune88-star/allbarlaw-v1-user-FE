//* react core

//* external
import styled from 'styled-components'

//* internal
import { MAZE_FONT } from '../../../constants'
import { MenuIcon } from '../../../assets/icons'

const CategoryGridItem = ({ name }) => {
  return (
    <ContainerDiv>
      <MenuIcon />
      <div style={{ ...MAZE_FONT.BODY_LG_18B }}>{name}</div>
    </ContainerDiv>
  )
}

export default CategoryGridItem

const ContainerDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
`
