//* react core

//* external
import styled from 'styled-components'

//* internal
import { MobileSearchInput } from '../components/atoms'
import { MobileRecommendationList } from '../components/molecules'
import { MobileSearchResultList } from '../components/organisms'
import { searchValueState } from '../valtio/search'
import { useEffect, useState } from 'react'

const MobileSearch = () => {
  const [inputValue, setInputValue] = useState('')
  console.log(inputValue)

  useEffect(() => {
    searchValueState.searchValue = inputValue
  }, [inputValue])

  const handleChangeSearchValue = value => {
    setInputValue(value)
  }

  return (
    <ContainerDiv>
      <MobileSearchInput searchValue={inputValue} onChange={handleChangeSearchValue} />
      {!!searchValueState.searchValue?.length ? <MobileRecommendationList /> : <MobileSearchResultList />}
    </ContainerDiv>
  )
}

export default MobileSearch

const ContainerDiv = styled.div`
  min-height: 100%;
`
