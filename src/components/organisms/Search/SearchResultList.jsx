//* react core
import { useState, useEffect } from 'react'

//* external
import { useSnapshot } from 'valtio'

//* internal
import { BlogSearchResult, TotalSearchResult, VideoSearchResult } from '../../molecules'
import { Tab } from '../../atoms'
import { VALTIO } from '../../../constants/valtio'
import { styled } from 'styled-components'
import { MEDIA_QUERY } from '../../../constants'

const SearchResultList = () => {
  const [selectedTab, setSelectedTab] = useState(0)
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [searchValue])

  const handleChangeTab = tab => {
    setSelectedTab(tab)
  }

  const tabRender = () => {
    switch (selectedTab) {
      case 1:
        return <BlogSearchResult />
      case 2:
        return <VideoSearchResult />
      default:
        return <TotalSearchResult selectedTab={selectedTab} onChangeTab={handleChangeTab} />
    }
  }

  return (
    <div style={{ width: '100%' }}>
      <Tab selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
      <SearchResultDiv>{tabRender()}</SearchResultDiv>
    </div>
  )
}

const SearchResultDiv = styled.div`
  max-width: 720px;
  margin: 0 auto 80px;
`

export default SearchResultList
