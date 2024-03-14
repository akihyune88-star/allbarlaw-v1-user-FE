//* react core
import { useEffect, useState } from 'react'

//* external
import { css, styled } from 'styled-components'
import _ from 'lodash'
import { useLocation } from 'react-router-dom'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../../constants'
import { useMediaQuery, useParamValtio } from '../../../hooks'
import { ChevronRightIcon } from '../../../assets/icons'
import { BlogList, ListTitle, Top3List } from '../../molecules/Case'
import { MobileCategoryModal } from '../../molecules'
import { getBlogListApi, getBlogVideoApi, getInitApi } from '../../../api'
import { VALTIO } from '../../../constants/valtio'

const SubCategoryDetail = () => {
  const [modalOpen, setModalOpen] = useState(false)
  const { pathname } = useLocation()
  const { categoryName, subcategoryName, tags } = useParamValtio()
  const { isMobile } = useMediaQuery()

  const getListData = async () => {
    if (_.isEmpty(sessionStorage.getItem('categories'))) {
      await getInitApi()
    }
    const categories = JSON.parse(sessionStorage.getItem('categories'))
    if (pathname === ROUTES.CASE_LIST && !VALTIO.CASE_LIST.cursorId) {
      getBlogListApi(categories[0]?.subcategories[0]?.id ?? 1)
    } else if (pathname === ROUTES.CASE_VIDEO && !VALTIO.CASE_VIDEO.cursorId) {
      getBlogVideoApi(categories[0]?.subcategories[0]?.id ?? 1)
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0)
    getListData()
  }, [])

  return (
    <ContainerDiv $isBlogList={pathname === ROUTES.CASE_LIST}>
      <TitleWrapDiv>
        {categoryName}
        <ChevronRightIcon style={{ width: 20, height: 8 }} />
        {subcategoryName}
        {isMobile && <SelectCategoryButton onClick={() => setModalOpen(true)}>분야 선택</SelectCategoryButton>}
      </TitleWrapDiv>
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
      <MobileCategoryModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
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

const TitleWrapDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16B}
  padding-top: 32px;
  padding-bottom: 32px;
  display: flex;
  align-items: center;
  position: relative;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_SM_12B}
    padding: 15.5px 24px;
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

const SelectCategoryButton = styled.button`
  ${MAZE_FONT.CAPTION_SM_12M};
  color: ${MAZE_COLOR.WHITE};
  background-color: ${MAZE_COLOR.MAIN_GREEN};
  padding: 7.5px 12px;
  border-radius: 100px;
  position: absolute;
  right: 24px;
`

const ListWrapDiv = styled.div`
  ${MEDIA_QUERY.mobile} {
    padding-left: 24px;
    padding-right: 24px;
  }
`

export default SubCategoryDetail
