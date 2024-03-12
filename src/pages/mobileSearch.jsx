//* react core
import { useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { MobileSearchInput } from '../components/atoms'
import { MobileRecommendationList } from '../components/molecules'
import { MobileSearchResultList } from '../components/organisms'
import { useBodyOverflow } from '../hooks'

const MobileSearch = () => {
  const [searchValue, setSearchValue] = useState('')

  const handleChangeSearchValue = value => setSearchValue(value)

  useBodyOverflow(!!searchValue.length)

  return (
    <ContainerDiv>
      <MobileSearchInput searchValue={searchValue} onChange={handleChangeSearchValue} />
      {!!searchValue.length ? <MobileRecommendationList searchValue={searchValue} /> : <MobileSearchResultList />}
    </ContainerDiv>
  )
}

export default MobileSearch

const ContainerDiv = styled.div`
  min-height: 100%;
`
