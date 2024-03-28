//* react core
import { useEffect, useState } from 'react'

//* external
import styled from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { MobileSearchInput } from '../components/atoms'
import { MobileRecommendationList } from '../components/molecules'
import { MobileSearchResultList } from '../components/organisms'
import { VALTIO } from '../constants/valtio'
import { useBodyOverflow } from '../hooks'

const MobileSearch = () => {
  const [inputValue, setInputValue] = useState('')

  const { isInputFocused } = useSnapshot(VALTIO.INPUT_FOCUS)

  const handleChangeSearchValue = value => {
    setInputValue(value)
  }

  useBodyOverflow(isInputFocused)

  useEffect(() => {
    VALTIO.SEARCH_VALUE.searchValue = ''
  }, [])

  return (
    <ContainerDiv>
      <MobileSearchInput inputValue={inputValue} onChange={handleChangeSearchValue} />
      {isInputFocused ? (
        <MobileRecommendationList inputValue={inputValue} onChange={handleChangeSearchValue} />
      ) : (
        <MobileSearchResultList />
      )}
    </ContainerDiv>
  )
}

export default MobileSearch

const ContainerDiv = styled.div`
  min-height: 100%;
`
