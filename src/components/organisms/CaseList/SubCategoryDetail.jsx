//* react core
import { useEffect } from 'react'

//* external
import { css, styled } from 'styled-components'
import _ from 'lodash'
import { useLocation } from 'react-router-dom'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../../constants'
import { useParamValtio } from '../../../hooks'
import { BlogList, CaseTitle, ListTitle, Top3List } from '../../molecules/Case'
import { getBlogListApi, getBlogVideoApi, getInitApi } from '../../../api'

const SubCategoryDetail = () => {
  const { pathname } = useLocation()
  const { tags } = useParamValtio()

  const getListData = async () => {
    if (_.isEmpty(sessionStorage.getItem('categories'))) {
      await getInitApi()
    }
    const categories = JSON.parse(sessionStorage.getItem('categories'))
    if (pathname === ROUTES.CASE_LIST) {
      getBlogListApi(categories[0].subcategories[0].id)
    } else if (pathname === ROUTES.CASE_VIDEO) {
      getBlogVideoApi(categories[0].subcategories[0].id)
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0)
    getListData()
  }, [])

  return (
    <ContainerDiv $isBlogList={pathname === ROUTES.CASE_LIST}>
      <CaseTitle />
      {!_.isEmpty(tags) && (
        <HashTagWrapDiv>
          {tags.map((item, i) => (
            <p key={item}>#{item}</p>
          ))}
        </HashTagWrapDiv>
      )}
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

const HashTagWrapDiv = styled.div`
  ${MAZE_FONT.CAPTION_LG_14R};
  display: flex;
  flex-wrap: wrap;
  padding: 20px 24px;
  background: rgba(8, 172, 4, 0.05);
  gap: 10px;
  color: ${MAZE_COLOR.MAIN_GREEN};

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
    flex-wrap: nowrap;
    overflow-x: scroll;
    white-space: nowrap;
  }
`

const ListWrapDiv = styled.div`
  ${MEDIA_QUERY.mobile} {
    padding-left: 24px;
    padding-right: 24px;
  }
`

export default SubCategoryDetail
