//* react core

//* external
import styled from 'styled-components'

//* internal
import { MAZE_COLOR, MAZE_FONT } from '../../../constants'
import { CategoryItemIcon, SeeMoreIcon } from '../../../assets/icons'

const CategoryGridItem = ({ name, selectedCategory, onClick }) => {
  const isSelected = selectedCategory === name

  return (
    <ContainerDiv onClick={() => onClick(name)}>
      {name !== '더보기' ? <CategoryItemIcon /> : <SeeMoreIcon />}
      <div
        style={{
          ...MAZE_FONT.BODY_LG_18B,
          color: isSelected && MAZE_COLOR.MAIN_GREEN,
          fontWeight: isSelected && '700',
        }}
      >
        {name}
      </div>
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
  cursor: pointer;
`
