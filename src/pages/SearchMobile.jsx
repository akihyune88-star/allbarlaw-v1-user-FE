//* react core
import { useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { MobileSearchInput } from '../components/atoms'
import { MobileSearchList } from '../components/molecules'

const SearchMobile = () => {
  const [searchValue, setSearchValue] = useState('')

  const handleChangeSearchValue = value => setSearchValue(value)

  return (
    <ContainerDiv>
      <MobileSearchInput searchValue={searchValue} onChange={handleChangeSearchValue} />
      {!!searchValue.length && <MobileSearchList />}
      <div>hi</div>
    </ContainerDiv>
  )
}

export default SearchMobile

const ContainerDiv = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100%;
`
