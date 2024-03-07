//* react core

//* external
import styled from 'styled-components'

//* internal
import { BREAK_POINT, MAZE_COLOR, MAZE_FONT } from '../../../constants'
import LikeBox from '../LikeBox'
import { BlogImg } from '../../../assets/images'

const SwiperBlogItem = ({ item }) => {
  return (
    <ContainerDiv>
      <CategoryDiv>{item.category}</CategoryDiv>
      <ImageWrapper>
        <Image src={BlogImg} alt='blogImage' />
      </ImageWrapper>
      <ContentWrapperDiv>
        <LikeBox isLiked={item.isLiked} count={212} />
        <TitleDiv>{item.title}</TitleDiv>
        <ContentDiv>{item.content}</ContentDiv>
      </ContentWrapperDiv>
    </ContainerDiv>
  )
}

export default SwiperBlogItem

const ContainerDiv = styled.div`
  background-color: ${MAZE_COLOR.WHITE};
  padding: 32px 24px;
  border-radius: 32px;
  box-shadow:
    0px 0px 4px rgba(0, 0, 0, 0.1),
    0px 4px 6px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 24px;
  cursor: pointer;
`

const ImageWrapper = styled.div`
  width: 100%;
  height: 0;
  padding-top: calc(220 / 256 * 100%);
  position: relative;
`

const Image = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px;
`

const CategoryDiv = styled.div`
  width: 100%;
  ${MAZE_FONT.HEADING_SM_20B}
  font-weight: 700;
  text-align: center;
  padding: 10px 0px;
  border-top: 1px solid ${MAZE_COLOR.MAIN_GREEN};
  border-bottom: 1px solid ${MAZE_COLOR.MAIN_GREEN};
`

const ContentWrapperDiv = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  gap: 12px;
`

const TitleDiv = styled.div`
  font-family: pretendard;
  font-size: 16px;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  line-height: 28px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    font-size: 14px;
  }
`

const ContentDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16M};
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`
