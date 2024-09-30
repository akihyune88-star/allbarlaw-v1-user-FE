//* external
import { css, styled } from 'styled-components'
import { useLocation } from 'react-router-dom'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY, ROUTES } from '../../../constants'
import { Ellipse } from '../../../assets/icons'
import { useParamValtio } from '../../../hooks'
import {
  getAllBlogListApi,
  getAllBlogVideoApi,
  getBlogListApi,
  getBlogVideoApi,
  getRecommendedBlogApi,
  getRecommendedVideoApi,
} from '../../../api'

const ListTitle = () => {
  const { pathname } = useLocation()
  const { sort, subcategoryId, categoryName } = useParamValtio()

  const isAllCategoryContent = categoryName === '전체'

  const setSortBy = selectedSort => {
    if (selectedSort === sort) return

    if (pathname === ROUTES.CASE_LIST) {
      if (selectedSort === 'recommended') {
        isAllCategoryContent ? getRecommendedBlogApi() : getRecommendedBlogApi(subcategoryId)
      } else {
        isAllCategoryContent ? getAllBlogListApi(selectedSort) : getBlogListApi(subcategoryId, selectedSort)
      }
    } else {
      if (selectedSort === 'recommended') {
        isAllCategoryContent ? getRecommendedVideoApi() : getRecommendedVideoApi(subcategoryId)
      } else {
        isAllCategoryContent ? getAllBlogVideoApi(selectedSort) : getBlogVideoApi(subcategoryId, selectedSort)
      }
    }

    window.scrollTo(0, 0)
  }

  const sortOption = [
    { name: 'recommended', desc: '추천순' },
    { name: 'likesCount', desc: '공감순' },
    { name: 'latest', desc: '최신순' },
  ]

  return (
    <ContainerDiv>
      <SortButtonWrapDiv>
        {sortOption.map(item => {
          const isClicked = item.name === sort
          return (
            <SortButton key={item.name} onClick={() => setSortBy(item.name)} $isClicked={isClicked}>
              <Ellipse fill={isClicked ? MAZE_COLOR.BLACK : 'rgba(0, 0, 0, 0.3)'} />
              {item.desc}
            </SortButton>
          )
        })}
      </SortButtonWrapDiv>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  display: flex;
  justify-content: end;
  align-items: center;
`

const SortButtonWrapDiv = styled.div`
  display: flex;
  gap: 16px;

  ${MEDIA_QUERY.mobile} {
    gap: 8px;
    white-space: nowrap;
    /* margin-left: auto; */
  }
`

const SortButton = styled.button`
  ${({ $isClicked }) =>
    $isClicked
      ? css`
          ${MAZE_FONT.BODY_SM_16B};
          ${MEDIA_QUERY.mobile} {
            ${MAZE_FONT.CAPTION_LG_14B};
          }
        `
      : css`
          ${MAZE_FONT.BODY_SM_16M};
          color: rgba(0, 0, 0, 0.3);
          ${MEDIA_QUERY.mobile} {
            ${MAZE_FONT.CAPTION_LG_14M};
            color: rgba(0, 0, 0, 0.3);
          }
        `};
  display: flex;
  align-items: center;
  gap: 8px;

  ${MEDIA_QUERY.mobile} {
    gap: 4px;
  }
`

export default ListTitle
