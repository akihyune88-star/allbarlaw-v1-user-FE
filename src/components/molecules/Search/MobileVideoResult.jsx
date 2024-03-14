//* react core
import { useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { GrayButton, MobileCaseNumberInfo } from '../../atoms'
import CardList from '../CardList'

const MobileVideoResult = ({ videoList, videoCaseNumber }) => {
  const [currentPage, setCurrentPage] = useState(1)

  return (
    <ContainerDiv>
      <MobileCaseNumberInfo caseName={'동영상 사례'} caseNumber={videoCaseNumber} />
      <CardList list={videoList} type={'video'} />
      <GrayButton
        style={{ margin: '24px 0px' }}
        onClick={() => setCurrentPage(currentPage + 1)}
      >{`동영상 더보기 ${currentPage * 5}/${videoCaseNumber}`}</GrayButton>
    </ContainerDiv>
  )
}

export default MobileVideoResult

const ContainerDiv = styled.div`
  padding: 0px 24px;
`
