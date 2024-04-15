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
  const { isMobile } = useMediaQuery()
  const { isInputFocused } = useSnapshot(VALTIO.INPUT_FOCUS)

  useBodyOverflow(isInputFocused)

  return (
    <ContainerDiv>
      {isMobile && <MobileSearchInput />}
      {isInputFocused ? <MobileRecommendationList /> : <SearchResultList />}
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
