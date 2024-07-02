//* react core
import { useEffect } from 'react'

//* external
import { css, styled } from 'styled-components'
import _ from 'lodash'
import { useLocation } from 'react-router-dom'

//* internal
import { MAZE_COLOR, MEDIA_QUERY, ROUTES } from '../../../constants'
import { BlogList, CaseTitle, HashTag, ListTitle, Top3List } from '../../molecules/Case'
import { getAllBlogListApi, getAllBlogVideoApi, getBlogListApi, getBlogVideoApi, getInitApi } from '../../../api'
import { useParamValtio } from '../../../hooks'

const SubCategoryDetail = () => {
  const { pathname, state } = useLocation()
  const { tags } = useParamValtio()

  const getListData = async () => {
    if (_.isEmpty(sessionStorage.getItem('categories'))) {
      await getInitApi()
    }

    if (pathname === ROUTES.CASE_LIST) {
      !!state ? getBlogListApi(state) : getAllBlogListApi('latest', false, true)
    } else if (pathname === ROUTES.CASE_VIDEO) {
      !!state ? getBlogVideoApi(state) : getAllBlogVideoApi('latest', false, true)
    }
  }

  useEffect(() => {
    getListData()
  }, [])

  return (
    <ContainerDiv $isBlogList={pathname === ROUTES.CASE_LIST}>
      <StickerDiv>
        <CaseTitle />
        <HashTag tags={_.uniq(tags)} />
      </StickerDiv>
      <ListTitle />
      {/* <Top3List /> */}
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
  top: 64px;
  background-color: ${MAZE_COLOR.WHITE};
  z-index: 2;

  ${MEDIA_QUERY.mobile} {
    top: 113px;
  }
`

export default SubCategoryDetail
