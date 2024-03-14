//* react core

//* external
import styled from 'styled-components'

//* internal
import LikeBox from '../atoms/LikeBox'
import { BREAK_POINT, MAZE_FONT } from '../../constants'
import { CategoryTree } from '../atoms'

const BlogCard = ({ categoryName, subcategoryName, thumbnail, isLiked, likesCount, title, aiContent }) => {
  return (
    <ContainerDiv>
      <LikeAndCategoryWrapperDiv>
        <LikeBox isLiked={isLiked} count={likesCount} />
        <CategoryTree category={categoryName} specificCategory={subcategoryName} />
      </LikeAndCategoryWrapperDiv>
      <BlogWrapperDiv>
        <ContentWrapperDiv>
          <TitleDiv>{title}</TitleDiv>
          <ContentDiv>{aiContent}</ContentDiv>
        </ContentWrapperDiv>
        <img
          src='https://blogthumb.pstatic.net/MjAyNDAzMDhfMTk5/MDAxNzA5ODYyNDQ1OTMx.QFWL5AmcEjPKpLZd2jbn8wXn_f2VKtM6fkF1jNhDeewg.y3IcAT-uVDmb6kcm0KgnjiuVPcdanxbNqSc4Q4_ylJgg.JPEG/KakaoTalk_20240308_091535280_21.jpg?type=w2'
          alt='thumbnail'
        />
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
  box-shadow: 0px 0px 4px rgba(0, 0, 0, 0.1), 0px 4px 6px rgba(0, 0, 0, 0.12);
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
  ${MAZE_FONT.BODY_SM_16B}
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    ${MAZE_FONT.CAPTION_LG_14B}
    line-height: 19.6px;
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
