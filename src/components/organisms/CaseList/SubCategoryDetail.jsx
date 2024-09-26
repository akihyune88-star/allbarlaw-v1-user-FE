//* react core
import { useEffect } from 'react'

//* external
import { styled } from 'styled-components'
import _ from 'lodash'
import { useLocation } from 'react-router-dom'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../../constants'
import { BlogList, CaseTitle, ListTitle } from '../../molecules/Case'
import { getInitApi, getRecommendedBlogApi, getRecommendedVideoApi } from '../../../api'
import { useMediaQuery, useParamValtio } from '../../../hooks'

const SubCategoryDetail = () => {
  const { pathname, state } = useLocation()
  const { totalCaseCount, subcategoryId } = useParamValtio()

  const { isMobile } = useMediaQuery()

  const getListData = async () => {
    if (_.isEmpty(sessionStorage.getItem('categories'))) {
      await getInitApi()
    }

    if (pathname === ROUTES.CASE_LIST) {
      subcategoryId > 0 ? getRecommendedBlogApi(subcategoryId) : getRecommendedBlogApi()
    } else if (pathname === ROUTES.CASE_VIDEO) {
      subcategoryId > 0 ? getRecommendedVideoApi(subcategoryId) : getRecommendedVideoApi()
    }
  }

  useEffect(() => {
    getListData()
  }, [subcategoryId])

  return (
    <ContainerDiv $isBlogList={pathname === ROUTES.CASE_LIST}>
      <StickerDiv>
        <InfoWrapperDiv>
          <CaseTitle />
          {!isMobile && <TotalCountDiv>{`전체 ${totalCaseCount.toLocaleString()}개`}</TotalCountDiv>}
        </InfoWrapperDiv>
        {!isMobile && <ListTitle />}
      </StickerDiv>
      {isMobile && (
        <CountAndTitleDiv>
          <TotalCountDiv>{`전체 ${totalCaseCount.toLocaleString()}개`}</TotalCountDiv>
          <ListTitle />
        </CountAndTitleDiv>
      )}
      <BlogList />
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  padding-left: 40px;
  padding-right: 40px;
  width: 910px;

  ${MEDIA_QUERY.mobile} {
    width: 100%;
    padding-left: 0px;
    padding-right: 0px;
  }
`

const StickerDiv = styled.div`
  position: sticky;
  display: flex;
  justify-content: space-between;
  align-items: center;
  top: 64px;
  background-color: ${MAZE_COLOR.WHITE};
  z-index: 2;
  border-bottom: 1px solid ${MAZE_COLOR.BLACK};
  padding-top: 32px;
  padding-bottom: 24px;

  ${MEDIA_QUERY.mobile} {
    top: 113px;
    padding: 0px;
    border: none;
  }
`

const InfoWrapperDiv = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;

  ${MEDIA_QUERY.mobile} {
    width: 100%;
  }
`

const TotalCountDiv = styled.div`
  ${MAZE_FONT.CAPTION_LG_14M};
  color: #00000080;

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
  }
`

const CountAndTitleDiv = styled.div`
  ${MEDIA_QUERY.mobile} {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15.5px 0px;
    margin: 0 24px;
    border-bottom: 1px solid ${MAZE_COLOR.BLACK};

    position: sticky;
    top: 162px;
    z-index: 1;
    background-color: ${MAZE_COLOR.WHITE};
  }
`

export default SubCategoryDetail
