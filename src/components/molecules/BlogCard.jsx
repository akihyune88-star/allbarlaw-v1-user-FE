//* react core

//* external
import styled from 'styled-components'

//* internal
import LikeBox from '../atoms/LikeBox'
import CategoryArrowBox from '../atoms/CategoryArrowBox'
import { BlogImg } from '../../assets/images'
import { BREAK_POINT, MAZE_FONT } from '../../constants'

const BlogCard = props => {
  const { isLiked, category, specificCategory, title, content, blogImage } = props

  return (
    <ContainerDiv>
      <LikeAndCategoryWrapperDiv>
        <LikeBox isLiked={isLiked} count={212} />
        <CategoryArrowBox category={category} specificCategory={specificCategory} />
      </LikeAndCategoryWrapperDiv>
      <BlogWrapperDiv>
        <ContentWrapperDiv>
          <TitleDiv>{title}</TitleDiv>
          <ContentDiv>{content}</ContentDiv>
        </ContentWrapperDiv>
        <img src={BlogImg} alt='blogImage' />
      </BlogWrapperDiv>
    </ContainerDiv>
  )
}

export default BlogCard

const ContainerDiv = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 24px;
  gap: 12px;
  border-radius: 16px;
  box-shadow:
    0px 0px 4px rgba(0, 0, 0, 0.1),
    0px 4px 6px rgba(0, 0, 0, 0.12);
`

const LikeAndCategoryWrapperDiv = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`

const BlogWrapperDiv = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;

  img {
    width: 80px;
    height: 80px;
    border-radius: 12px;
  }
`

const ContentWrapperDiv = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
  width: 70%;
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

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    font-size: 14px;
  }
`

const ContentDiv = styled.div`
  ${MAZE_FONT.CAPTION_SM_12M};
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`
