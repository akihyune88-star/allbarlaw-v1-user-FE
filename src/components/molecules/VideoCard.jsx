//* react core

//* external
import styled from 'styled-components'
import { useNavigate, useSearchParams } from 'react-router-dom'

//* internal
import LikeBox from '../atoms/LikeBox'
import { CategoryTree } from '../atoms'
import { MAZE_COLOR, MAZE_FONT, ROUTES } from '../../constants'

const VideoCard = ({ categoryName, subcategoryName, thumbnail, isLiked, likesCount, title, id }) => {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  const clickCardHandler = () => {
    navigate(ROUTES.CASE_VIDEO)
    setSearchParams({ video: id })
  }

  return (
    <ContainerDiv onClick={clickCardHandler}>
      <img src={thumbnail} alt='thumbnail' style={{ width: '100%', borderRadius: '12px', marginBottom: '10px' }} />
      <LikeAndCategoryWrapperDiv>
        <CategoryTree category={categoryName} specificCategory={subcategoryName} />
        <LikeBox isLiked={isLiked} count={likesCount} />
      </LikeAndCategoryWrapperDiv>
      <TitleDiv>{title}</TitleDiv>
    </ContainerDiv>
  )
}

export default VideoCard

const ContainerDiv = styled.div`
  width: 100%;
  background-color: ${MAZE_COLOR.WHITE};
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 24px;
  border-radius: 16px;
  box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.1), 0px 4px 6px rgba(0, 0, 0, 0.12);
  cursor: pointer;
`

const LikeAndCategoryWrapperDiv = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
`

const TitleDiv = styled.div`
  /* width: 90%; */
  ${MAZE_FONT.CAPTION_LG_14B}
  overflow-x: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`
