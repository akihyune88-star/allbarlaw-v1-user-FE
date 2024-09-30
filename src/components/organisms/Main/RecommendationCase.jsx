//* react core

//* external
import { useSnapshot } from 'valtio'

//* internal
import styled from 'styled-components'
import { BREAK_POINT, MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../../constants'
import { Button, InfoTextBox, ShadowBorder } from '../../atoms'
import { BlogCard } from '../../molecules'
import { useMediaQuery } from '../../../hooks'
import { useNavigate } from 'react-router-dom'
import { VALTIO } from '../../../constants/valtio'
import { Fragment } from 'react'
import { setBlogLikeHandler } from '../../../Helpers'

const RecomendationCase = () => {
  const { blogCases } = useSnapshot(VALTIO.RECOMMAND_CASE)

  const { isMobile } = useMediaQuery()

  const navigate = useNavigate()

  const handleClick = () => {
    VALTIO.SEARCH_VALUE.searchValue = ''
    navigate(ROUTES.CASE_LIST)
  }

  return (
    <ContainerDiv>
      <InfoTextBox
        color={MAZE_COLOR.BLACK}
        caseInfo={'변호사의 법률정보'}
        description={'Blog Case'}
        style={{
          paddingBottom: isMobile ? '20px' : '40px',
          borderBottom: isMobile ? `1px solid ${MAZE_COLOR.BLACK}` : 'none',
          width: 'calc(100% - 48px)',
        }}
      />
      <ListContainerDiv>
        {blogCases.map(item => (
          <Fragment key={item.id}>
            <BlogCard
              categoryName={item.categoryName}
              originalContentLength={item.originalContentLength}
              subcategoryName={item.subcategoryName}
              thumbnail={item.thumbnail}
              isLiked={item.isLiked}
              likesCount={item.likesCount}
              title={item.title}
              aiContent={item.aiContent}
              id={item.id}
              clickLikeFn={() => setBlogLikeHandler(item.id, VALTIO.RECOMMAND_CASE)}
              lawyerName={item.lawyerName}
              lawfirmName={item.lawfirmName}
            />
            <SparatorDiv />
          </Fragment>
        ))}
      </ListContainerDiv>
      <OtherButton onClick={handleClick}>Blog Case 더 알아보기</OtherButton>
      {!isMobile && <ButtonSparatorDiv />}
    </ContainerDiv>
  )
}

export default RecomendationCase

const ContainerDiv = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 80px 0px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    padding: 40px 0;
  }
`

const ListContainerDiv = styled.div`
  max-width: 1000px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-bottom: 20px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    width: 100%;
    gap: 0;
    padding: 0 24px 24px;
  }
`
const SparatorDiv = styled.div`
  height: 1px;
  background-color: ${MAZE_COLOR.GREY50};
  width: calc(100% - 48px);
`

const OtherButton = styled.button`
  ${MAZE_FONT.BODY_SM_16M};
  color: ${MAZE_COLOR.WHITE};
  background-color: ${MAZE_COLOR.MAIN_GREEN};
  padding: 10px 30px;
  border-radius: 100px;
  margin-top: 20px;
  z-index: 2;

  ${MEDIA_QUERY.mobile} {
    font-size: 14px;
    width: calc(100% - 48px);
    margin-top: 0px;
  }
`

const ButtonSparatorDiv = styled.div`
  height: 1px;
  background-color: ${MAZE_COLOR.MAIN_GREEN};
  width: 100%;
  max-width: 1000px;
  position: relative;
  top: -15px;
`
