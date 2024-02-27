//* react core

//* external
import styled from 'styled-components'

//* internal
import LikeBox from '../atoms/LikeBox'
import CategoryArrowBox from '../atoms/CategoryArrowBox'
import { BlogImg } from '../../assets/images'
import { BREAK_POINT, MAZE_FONT } from '../../constants'

const BlogCard = () => {
  return (
    <ContainerDiv>
      <LikeAndCategoryWrapperDiv>
        <LikeBox isLiked={false} count={212} />
        <CategoryArrowBox category='재산범죄' specificCategory='사기/공갈' />
      </LikeAndCategoryWrapperDiv>
      <BlogWrapperDiv>
        <ContentWrapperDiv>
          <TitleDiv>보이스피싱 인출책에 대한 검찰단계에서 무혐의 처분을 받아낸 사례</TitleDiv>
          <ContentDiv>
            보이스피싱 하위 조직원들에 대한 형량은 정부 지침 및 대검찰청 가이드라인에 따라 계속 늘어나고 있고, 구속율과
            실형 선고율도 급속히높아졌는데요. 오늘은 바로 이 보이스피싱 인출책에 대하여 검찰 단계에서부터 기소를 막은,
            3개가 보이스피싱 하위 조직원들에 대한 형량은 정부 지침 및 대검찰청 가이드라인에 따라 계속 늘어나고 있고,
            구속율과 실형 선고율도 급속히높아졌는데요. 오늘은 바로 이 보이스피싱 인출책에 대하여 검찰 단계에서부터
            기소를 막은, 3개가
          </ContentDiv>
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
