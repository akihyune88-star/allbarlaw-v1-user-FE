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
  }

  const sortOption = [
    { name: 'recommended', desc: '추천순' },
    { name: 'likesCount', desc: '공감순' },
    { name: 'latest', desc: '최신순' },
  ]

  return (
    <ContainerDiv>
      {/* <ListTitleWrapDiv>
        <p>올바른 법률정보</p>
        <TotalCountP>총 {totalCaseCount}건</TotalCountP>
      </ListTitleWrapDiv> */}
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
  /* justify-content: space-between; */
  justify-content: end;
  align-items: center;
  padding: 24px 0;

  ${MEDIA_QUERY.mobile} {
    padding: 12px 24px;
    position: sticky;
    top: 210px;
    z-index: 1;
    background-color: ${MAZE_COLOR.WHITE};
  }
`

const ListTitleWrapDiv = styled.div`
  display: flex;
  align-items: center;
  ${MAZE_FONT.BODY_LG_18B};
  gap: 12px;
  white-space: nowrap;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.BODY_SM_16B};
    gap: 8px;
  }
`

const TotalCountP = styled.p`
  ${MAZE_FONT.BODY_SM_16B};
  color: ${MAZE_COLOR.MAIN_GREEN};

  ${MEDIA_QUERY.mobile} {
    font-size: 14px;
  }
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
