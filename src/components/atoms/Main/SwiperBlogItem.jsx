//* react core

//* external
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'

//* internal
import { BREAK_POINT, MAZE_COLOR, MAZE_FONT, ROUTES } from '../../../constants'
import LikeBox from '../LikeBox'

const SwiperBlogItem = ({ categoryName, thumbnail, isLiked, likesCount, title, aiContent, id }) => {
  const navigate = useNavigate()

  return (
    <ContainerDiv onClick={() => navigate(`${ROUTES.CASE_LIST}/${id}`)}>
      <CategoryDiv>{categoryName}</CategoryDiv>
      <ImageWrapper>
        <Image src={thumbnail} alt='thumbnail' />
      </ImageWrapper>
      <ContentWrapperDiv>
        <LikeBox isLiked={isLiked} likesCount={likesCount} />
        <TitleDiv>{title}</TitleDiv>
        <ContentDiv>{aiContent}</ContentDiv>
      </ContentWrapperDiv>
    </ContainerDiv>
  )
}

export default SwiperBlogItem

const ContainerDiv = styled.div`
  background-color: ${MAZE_COLOR.WHITE};
  padding: 32px 24px;
  border-radius: 32px;
  box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.1), 0px 4px 6px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 24px;
  cursor: pointer;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    padding: 24px;
    border-radius: 16px;
    gap: 12px;
  }
`

const CategoryDiv = styled.div`
  ${MAZE_FONT.HEADING_SM_20B}
  width: 100%;
  text-align: center;
  padding: 10px 0px;
  border-top: 1px solid ${MAZE_COLOR.MAIN_GREEN};
  border-bottom: 1px solid ${MAZE_COLOR.MAIN_GREEN};

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    ${MAZE_FONT.CAPTION_SM_12B}
    padding: 4px 0px;
  }
`

const ImageWrapper = styled.div`
  width: 100%;
  height: 0;
  padding-top: calc(220 / 256 * 100%);
  position: relative;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    padding-top: calc(132 / 202 * 100%);
  }
`

const Image = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    border-radius: 8px;
  }
`

const ContentWrapperDiv = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  gap: 12px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    gap: 8px;
  }
`

const TitleDiv = styled.div`
  ${MAZE_FONT.HEADING_SM_20B}
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  line-height: 28px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    ${MAZE_FONT.CAPTION_LG_14B}
    line-height: 19.6px;
  }
`

const ContentDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16M};
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    ${MAZE_FONT.CAPTION_SM_12M}
  }
`
