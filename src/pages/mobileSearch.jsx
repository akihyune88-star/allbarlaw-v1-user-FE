//* react core
import { useEffect, useState } from 'react'

//* external
import styled from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { MobileSearchInput } from '../components/atoms'
import { MobileRecommendationList } from '../components/molecules'
import { MobileSearchResultList } from '../components/organisms'
import { inputFocusState, searchValueState } from '../valtio/search'

const MobileSearch = () => {
  const [inputValue, setInputValue] = useState('')

  const { isInputFocused } = useSnapshot(inputFocusState)

  useEffect(() => {
    searchValueState.searchValue = inputValue
  }, [inputValue])

  const handleChangeSearchValue = value => {
    setInputValue(value)
  }

  return (
    <ContainerDiv>
      <MobileSearchInput searchValue={inputValue} onChange={handleChangeSearchValue} />
      {isInputFocused ? <MobileRecommendationList onChange={handleChangeSearchValue} /> : <MobileSearchResultList />}
    </ContainerDiv>
  )
}

export default MobileSearch

const ContainerDiv = styled.div`
  min-height: 100%;
`
