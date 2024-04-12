//* react core
import { useEffect, useState } from 'react'

//* external
import styled from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { MobileSearchInput } from '../components/atoms'
import { MobileRecommendationList } from '../components/molecules'
import { SearchResultList } from '../components/organisms'
import { VALTIO } from '../constants/valtio'
import { useBodyOverflow, useMediaQuery } from '../hooks'
import { MEDIA_QUERY } from '../constants'

const Search = () => {
  const [inputValue, setInputValue] = useState(VALTIO.SEARCH_VALUE.searchValue || '')
  const { isMobile } = useMediaQuery()
  const { isInputFocused } = useSnapshot(VALTIO.INPUT_FOCUS)

  const handleChangeSearchValue = value => {
    setInputValue(value)
  }

  useBodyOverflow(isInputFocused)

  useEffect(() => {
    return () => (VALTIO.SEARCH_VALUE.searchValue = '')
  }, [])

  return (
    <ContainerDiv>
      {isMobile && <MobileSearchInput inputValue={inputValue} onChange={handleChangeSearchValue} />}
      {isInputFocused ? (
        <MobileRecommendationList inputValue={inputValue} onChange={handleChangeSearchValue} />
      ) : (
        <SearchResultList />
      )}
    </ContainerDiv>
  )
}

export default Search

const ContainerDiv = styled.div`
  min-height: 100%;
  padding-top: 64px;

  ${MEDIA_QUERY.mobile} {
    padding-top: 0px;
  }
`
