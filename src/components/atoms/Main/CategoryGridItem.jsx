//* react core

//* external
import styled from 'styled-components'

//* internal
import { BREAK_POINT, MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { Minimize, SeeMoreIcon } from '../../../assets/icons'

const CategoryGridItem = ({ name, clickedImageUrl, imageUrl, selectedCategory, onClick }) => {
  const isSelected = selectedCategory === name

  return (
    <ContainerDiv onClick={() => onClick(name)}>
      <IconWrapperDiv $isSelected={isSelected && name !== ('더보기' || '닫기')}>
        {name === '닫기' ? (
          <Minimize />
        ) : name !== '더보기' ? (
          <img
            src={isSelected ? clickedImageUrl : imageUrl}
            alt='imageUrl'
            referrerPolicy='no-referrer'
            style={{ width: '36px', height: '36px' }}
          />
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

  ${MEDIA_QUERY.mobile} {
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
  background-color: ${({ $isSelected }) => ($isSelected ? MAZE_COLOR.MAIN_GREEN_OPACITY : MAZE_COLOR.GREY50)};
`

const CategoryItemDiv = styled.div`
  ${props => (props.$isSelected ? MAZE_FONT.BODY_LG_18B : MAZE_FONT.BODY_LG_18M)};
  color: ${props => (props.$isSelected ? MAZE_COLOR.MAIN_GREEN : 'inherit')};
  width: 131px;
  text-align: center;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;

  ${MEDIA_QUERY.mobile} {
    font-size: 14px;
    width: 103px;
  }
`
