//* react core
import { useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import SearchInputMobile from '../components/atoms/SearchInputMobile'

const SearchMobile = () => {
  const [searchValue, setSearchValue] = useState('')

  const handleChangeSearchValue = value => setSearchValue(value)

  return (
    <ContainerDiv>
      <SearchInputMobile searchValue={searchValue} onChange={handleChangeSearchValue} />
    </ContainerDiv>
  )
}

export default SearchMobile

const ContainerDiv = styled.div`
  display: flex;
  flex-direction: column;
`
