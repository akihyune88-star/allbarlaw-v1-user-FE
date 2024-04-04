//* react core
import { useEffect } from 'react'

//* external
import { css, styled } from 'styled-components'
import _ from 'lodash'
import { useLocation } from 'react-router-dom'

//* internal
import { MAZE_COLOR, MEDIA_QUERY, ROUTES } from '../../../constants'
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
    getListData()
  }, [])

  return (
    <ContainerDiv $isBlogList={pathname === ROUTES.CASE_LIST}>
      <StickerDiv>
        <CaseTitle />
        <HashTag />
      </StickerDiv>
      <ListWrapDiv>
        <ListTitle />
        <Top3List />
      </ListWrapDiv>
      <BlogList />
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  padding-left: 40px;
  padding-right: 40px;
  max-width: 910px;

  ${MEDIA_QUERY.mobile} {
    width: 100%;
    padding-left: 0px;
    padding-right: 0px;
  }
`

const StickerDiv = styled.div`
  position: sticky;
  top: 75px;
  background-color: ${MAZE_COLOR.WHITE};
  z-index: 1;
`

const ListWrapDiv = styled.div`
  ${MEDIA_QUERY.mobile} {
    padding: 0 24px 20px;
  }
`

export default SubCategoryDetail
