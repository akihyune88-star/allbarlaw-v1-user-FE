//* react core
import { useState, useEffect } from 'react'

//* external
import { useSnapshot } from 'valtio'

//* internal
import { MobileBlogResult, MobileTotalResult, MobileVideoResult } from '../../molecules'
import { MobileTab } from '../../atoms'
import { VALTIO } from '../../../constants/valtio'
import { searchApi } from '../../../api'

const MobileSearchResultList = () => {
  const [selectedTab, setSelectedTab] = useState(0)
  const { searchValue } = useSnapshot(VALTIO.SEARCH_VALUE)

  useEffect(() => {
    window.scrollTo(0, 0)
    searchApi(searchValue, '')
  }, [selectedTab])

  const handleChangeTab = tab => {
    setSelectedTab(tab)
  }

  return (
    <div style={{ width: '100%' }}>
      <MobileTab selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
      {selectedTab === 0 ? (
        <MobileTotalResult onChangeTab={handleChangeTab} />
      ) : selectedTab === 1 ? (
        <MobileBlogResult />
      ) : (
        <MobileVideoResult />
      )}
    </div>
  )
}

export default MobileSearchResultList
