//* react core

//* external
import styled from 'styled-components'

//* internal
import { CATEGORY, MAZE_COLOR, MAZE_FONT } from '../../../constants'

const CategoryTable = ({ selectedCategory, handleCategoryChange }) => {
  return (
    <ContainerDiv>
      <table>
        <tbody>
          {CATEGORY.map((category, idx) => (
            <tr key={idx}>
              <td>{category.category}</td>
              <td>
                <ul>
                  {category.subCategories.map((subCategory, subIdx) => (
                    <StyledLi
                      key={subIdx}
                      onClick={() => handleCategoryChange(category.category, subIdx)}
                      $selected={
                        selectedCategory.category === category.category && selectedCategory.subCategories === subIdx
                      }
                    >
                      {subCategory}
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
  height: 100%;
  overflow-y: scroll;

  table {
    border-collapse: collapse;
    width: 100%;
    height: 100%;
    border: 1px solid ${MAZE_COLOR.GREY50};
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
