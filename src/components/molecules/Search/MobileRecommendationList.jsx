//* react core

//* external
import _ from 'lodash'
import styled from 'styled-components'
import { MAZE_FONT } from '../../../constants'
import { filterCategories } from '../../../Helpers'
import { HighlightSearchText } from '../../atoms'
import { useSnapshot } from 'valtio'
import { searchValueState } from '../../../valtio/search'

//* internal

const MobileRecommendationList = () => {
  const { searchValue } = useSnapshot(searchValueState)
  const filteredCategories = filterCategories(searchValue)

  if (filteredCategories.length === 0)
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '5%' }}>
        추천 검색어가 없습니다.
      </div>
    )

  return (
    <ContainerDiv>
      {!_.isEmpty(searchValue) &&
        filteredCategories.map((item, index) => (
          <div key={index}>
            {item.subCategories.map(subCategory => (
              <ItemDiv key={subCategory.id + subCategory.subcategoryName}>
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
`
