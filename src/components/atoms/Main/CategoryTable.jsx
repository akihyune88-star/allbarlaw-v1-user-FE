//* external
import { useSnapshot } from 'valtio'
import styled from 'styled-components'
import { useLocation, useNavigate } from 'react-router-dom'

//* internal
import { MAZE_COLOR, MAZE_FONT, ROUTES } from '../../../constants'
import { VALTIO } from '../../../constants/valtio'
import { getBlogListApi, getBlogVideoApi } from '../../../api'
import { useParamValtio } from '../../../hooks'

const CategoryTable = ({ onClose, contentref }) => {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { categories } = useSnapshot(VALTIO.CATEGOTY)
  const { subcategoryId } = useParamValtio()

  const clickCategoryFn = id => {
    if (pathname === ROUTES.CASE_LIST) {
      getBlogListApi(id)
    } else if (pathname === ROUTES.CASE_VIDEO) {
      navigate(ROUTES.CASE_VIDEO, { replace: true })
      getBlogVideoApi(id)
    }
    onClose()
  }

  return (
    <ContainerDiv ref={contentref}>
      <table>
        <tbody>
          {categories.map((category, idx) => (
            <tr key={idx}>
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
  width: 100%;
  height: calc(100% - 60px);
  overflow-y: scroll;

  table {
    /* border-collapse: collapse; */
    width: 100%;
    height: 100%;
    /* border: 1px solid ${MAZE_COLOR.GREY50}; */
  }

  td {
    border-bottom: 1px solid ${MAZE_COLOR.GREY50};
    padding: 0;
  }

  td:first-child {
    width: 40%;
    ${MAZE_FONT.CAPTION_LG_14B}
    font-weight: 700;
    border-right: 1px solid ${MAZE_COLOR.GREY50};
    padding-left: 20px;
  }

  ul {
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

  background-color: ${({ $selected }) => ($selected ? '#08AC040D' : 'transparent')};
  color: ${({ $selected }) => ($selected ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.BLACK)};
  font-weight: ${({ $selected }) => ($selected ? '700' : '500')};
`
