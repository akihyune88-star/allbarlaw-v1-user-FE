//* react core
import { useEffect } from 'react'

//* external
import { css, styled } from 'styled-components'
import _ from 'lodash'
import { useLocation } from 'react-router-dom'

//* internal
import { MEDIA_QUERY, ROUTES } from '../../../constants'
import { BlogList, CaseTitle, HashTag, ListTitle, Top3List } from '../../molecules/Case'
import { getBlogListApi, getBlogVideoApi, getInitApi } from '../../../api'

const SubCategoryDetail = () => {
  const { pathname, state } = useLocation()

  const getListData = async () => {
    if (_.isEmpty(sessionStorage.getItem('categories'))) {
      await getInitApi()
    }
    const categories = JSON.parse(sessionStorage.getItem('categories'))
    if (pathname === ROUTES.CASE_LIST) {
      getBlogListApi(state ?? categories[0].subcategories[0].id)
    } else if (pathname === ROUTES.CASE_VIDEO) {
      getBlogVideoApi(state ?? categories[0].subcategories[0].id)
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0)
    getListData()
  }, [])

  return (
    <ContainerDiv $isBlogList={pathname === ROUTES.CASE_LIST}>
      <CaseTitle />
      <HashTag />
      <ListWrapDiv>
        <ListTitle />
        <Top3List />
        <BlogList />
      </ListWrapDiv>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  padding-left: 40px;
  padding-right: 40px;

  ${({ $isBlogList }) =>
    $isBlogList
      ? css`
          max-width: 680px;
        `
      : css`
          max-width: 980px;
        `};

  ${MEDIA_QUERY.mobile} {
    width: 100%;
    padding-left: 0px;
    padding-right: 0px;
  }
`

const ListWrapDiv = styled.div`
  ${MEDIA_QUERY.mobile} {
    padding-left: 24px;
    padding-right: 24px;
  }
`

export default SubCategoryDetail
