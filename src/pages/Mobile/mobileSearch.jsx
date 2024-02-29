//* react core
import { useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import useBodyOverflow from '../../hooks'
import { MobileSearchInput } from '../../components/atoms'
import { MobileSearchList } from '../../components/molecules'
import { MobileSearchResultList } from '../../components/organisms'

const MobileSearch = () => {
  const [searchValue, setSearchValue] = useState('')

  const handleChangeSearchValue = value => setSearchValue(value)

  useBodyOverflow(!!searchValue.length)

  return (
    <ContainerDiv>
      <MobileSearchInput searchValue={searchValue} onChange={handleChangeSearchValue} />
      {!!searchValue.length ? <MobileSearchList searchValue={searchValue} /> : <MobileSearchResultList />}
    </ContainerDiv>
  )
}

export default MobileSearch

const ContainerDiv = styled.div`
  min-height: 100%;
`
