//* external
import { useSnapshot } from 'valtio'
import styled from 'styled-components'
import { useLocation, useNavigate } from 'react-router-dom'

//* internal
import { MAZE_COLOR, MAZE_FONT, ROUTES } from '../../../constants'
import { VALTIO } from '../../../constants/valtio'
import { getAllBlogListApi, getAllBlogVideoApi, getBlogListApi, getBlogVideoApi } from '../../../api'
import { useParamValtio } from '../../../hooks'

const CategoryTable = ({ onClose, contentref }) => {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { categories } = useSnapshot(VALTIO.CATEGOTY)
  const { subcategoryId } = useParamValtio()

  const clickCategoryFn = (id = null) => {
    if (pathname === ROUTES.CASE_LIST) {
      !!id ? getBlogListApi(id) : getAllBlogListApi('latest', false, true)
    } else if (pathname === ROUTES.CASE_VIDEO) {
      navigate(ROUTES.CASE_VIDEO, { replace: true })
      !!id ? getBlogVideoApi(id) : getAllBlogVideoApi('latest', false, true)
    }
    onClose()
  }

  return (
    <ContainerDiv ref={contentref}>
      <table>
        <tbody>
          <tr>
            <td>전체</td>
            <td>
              <ul>
                <StyledLi onClick={() => clickCategoryFn()} $selected={!subcategoryId}>
                  전체
                </StyledLi>
              </ul>
            </td>
          </tr>
          {categories.map((category, idx) => (
            <tr key={category.id}>
              <td>{category.categoryName}</td>
              <td>
                <ul>
                  {category.subcategories.map(subcategory => (
                    <StyledLi
                      key={subcategory.id}
                      onClick={() => clickCategoryFn(subcategory.id)}
                      $selected={subcategoryId === subcategory.id}
                    >
                      {subcategory.subcategoryName}
                    </StyledLi>
                  ))}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </ContainerDiv>
  )
}

export default CategoryTable

const ContainerDiv = styled.div`
  height: calc(100% - 105px);
  overflow-y: scroll;
  border-collapse: collapse;
  position: relative;
  top: -1px;

  table {
    border: 1px solid ${MAZE_COLOR.GREY50};
    width: 100%;
  }

  td {
    border: 1px solid ${MAZE_COLOR.GREY50};
  }

  td:first-child {
    width: 40%;
    ${MAZE_FONT.CAPTION_LG_14B}
    padding-left: 20px;
  }

  ul {
    /* border: 1px solid ${MAZE_COLOR.GREY50}; */
    margin: 0;
    padding: 0;
    list-style-type: none;

    :last-child {
      border-bottom: none;
    }
  }
`

const StyledLi = styled.li`
  ${MAZE_FONT.CAPTION_LG_14M}
  padding-top: 8px;
  padding-bottom: 8px;
  padding-left: 20px;
  border-bottom: 1px solid ${MAZE_COLOR.GREY50};
  cursor: pointer;

  background-color: ${({ $selected }) => ($selected ? MAZE_COLOR.MAIN_GREEN_OPACITY : 'transparent')};
  color: ${({ $selected }) => ($selected ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.BLACK)};
  font-weight: ${({ $selected }) => ($selected ? '700' : '500')};
`
