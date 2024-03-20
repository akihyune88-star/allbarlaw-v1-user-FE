//* react core

//* external
import styled from 'styled-components'

//* internal
import { BREAK_POINT, MAZE_COLOR, MAZE_FONT } from '../../../constants'
import { SeeMoreIcon } from '../../../assets/icons'

const CategoryGridItem = ({ name, thumbnail, selectedCategory, onClick }) => {
  const isSelected = selectedCategory === name

  return (
    <ContainerDiv onClick={() => onClick(name)}>
      <IconWrapperDiv>
        {name !== '더보기' ? (
          <img src={thumbnail} alt='thumbnail' style={{ width: '36px', height: '36px' }} />
        ) : (
          <SeeMoreIcon />
        )}
      </IconWrapperDiv>
      <CategoryItemDiv $isSelected={isSelected}>{name}</CategoryItemDiv>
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

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    gap: 8px;
  }
`

const IconWrapperDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 60px;
  height: 60px;
  border-radius: 60px;
  background-color: ${MAZE_COLOR.GREY50};
`

const CategoryItemDiv = styled.div`
  ${props => (props.$isSelected ? MAZE_FONT.BODY_LG_18B : MAZE_FONT.BODY_LG_18M)};
  color: ${props => (props.$isSelected ? MAZE_COLOR.MAIN_GREEN : 'inherit')};

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    ${props => (props.$isSelected ? MAZE_FONT.CAPTION_SM_12B : MAZE_FONT.CAPTION_SM_12M)};
    color: ${props => (props.$isSelected ? MAZE_COLOR.MAIN_GREEN : 'inherit')};
  }
`
