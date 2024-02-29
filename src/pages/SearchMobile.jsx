//* react core
import { useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { MobileSearchInput } from '../components/atoms'
import { MobileSearchList } from '../components/molecules'
import useBodyOverflow from '../hooks'

const SearchMobile = () => {
  const [searchValue, setSearchValue] = useState('')

  const handleChangeSearchValue = value => setSearchValue(value)

  useBodyOverflow(!!searchValue.length)

  return (
    <ContainerDiv>
      <MobileSearchInput searchValue={searchValue} onChange={handleChangeSearchValue} />
      {!!searchValue.length ? <MobileSearchList /> : <div>hi</div>}
    </ContainerDiv>
  )
}

export default SearchMobile

const ContainerDiv = styled.div`
  min-height: 100%;
`
