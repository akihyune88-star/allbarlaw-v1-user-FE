//* react core

//* external
import { useSnapshot } from 'valtio'

//* internal
import styled from 'styled-components'
import { BREAK_POINT, MAZE_COLOR, ROUTES } from '../../../constants'
import { Button, InfoTextBox, ShadowBorder } from '../../atoms'
import { BlogCard } from '../../molecules'
import { useMediaQuery } from '../../../hooks'
import { useNavigate } from 'react-router-dom'
import { VALTIO } from '../../../constants/valtio'
import { Fragment } from 'react'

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
        caseInfo={'Blog Case'}
        description={'올바로 추천 사례 모음'}
        style={{
          paddingBottom: isMobile ? '20px' : '40px',
          borderBottom: isMobile ? `1px solid ${MAZE_COLOR.BLACK}` : 'none',
          width: 'calc(100% - 48px)',
        }}
      />
      <ListContainerDiv>
        {blogCases.map(item => (
          <Fragment key={item.id}>
            {isMobile ? (
              <Fragment>
                <BlogCard
                  categoryName={item.categoryName}
                  originalContentLength={item.originalContentLength}
                  subcategoryName={item.subcategoryName}
                  thumbnail={item.thumbnail}
                  likesCount={item.likesCount}
                  title={item.title}
                  aiContent={item.aiContent}
                  id={item.id}
                />
                <SparatorDiv />
              </Fragment>
            ) : (
              <ShadowBorder key={item.id}>
                <BlogCard
                  categoryName={item.categoryName}
                  originalContentLength={item.originalContentLength}
                  subcategoryName={item.subcategoryName}
                  thumbnail={item.thumbnail}
                  likesCount={item.likesCount}
                  title={item.title}
                  aiContent={item.aiContent}
                  id={item.id}
                />
              </ShadowBorder>
            )}
          </Fragment>
        ))}
      </ListContainerDiv>
      <Button
        selected
        style={{ width: isMobile ? 'calc(100% - 48px)' : '100%', maxWidth: 1000, padding: '4px 12px' }}
        onClick={handleClick}
      >
        <p style={{ fontSize: 12 }}>올바른 사례 모음 더 알아보기</p>
      </Button>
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
  gap: 20px;
  padding-bottom: 20px;

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    width: 100%;
    gap: 0;
    padding-bottom: 24px;
  }
`
const SparatorDiv = styled.div`
  height: 1px;
  background-color: ${MAZE_COLOR.GREY50};
  width: calc(100% - 48px);
`
