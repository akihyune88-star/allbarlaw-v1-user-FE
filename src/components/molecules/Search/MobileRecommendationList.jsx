//* react core

//* external
import _ from 'lodash'
import styled from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { MAZE_FONT } from '../../../constants'
import { filterCategories } from '../../../Helpers'
import { HighlightSearchText } from '../../atoms'
import { inputFocusState, searchValueState } from '../../../valtio/search'

const MobileRecommendationList = ({ onChange }) => {
  const { searchValue } = useSnapshot(searchValueState)

  const filteredCategories = filterCategories(searchValue)

  const handleClick = category => {
    onChange(category)
    inputFocusState.isInputFocused = false
  }

  return (
    <ContainerDiv>
      {!_.isEmpty(searchValue) &&
        filteredCategories.map((item, index) => (
          <div key={index}>
            {item.subCategories.map(subCategory => (
              <ItemDiv
                key={subCategory.id + subCategory.subcategoryName}
                onClick={() => handleClick(subCategory.subcategoryName)}
              >
                {HighlightSearchText(searchValue, subCategory.subcategoryName)}
              </ItemDiv>
            ))}
          </div>
        ))}
    </ContainerDiv>
  )
}

export default MobileRecommendationList

const ContainerDiv = styled.div`
  width: 100%;
  height: 100vh;
  overflow-y: scroll;
`

const ItemDiv = styled.div`
  width: 100%;
  ${MAZE_FONT.CAPTION_LG_14M}
  padding: 12px 0px 12px 24px;
  cursor: pointer;
`
