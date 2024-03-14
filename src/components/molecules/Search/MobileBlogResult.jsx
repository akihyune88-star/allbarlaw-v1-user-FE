//* react core
import { useState } from 'react'

//* external
import styled from 'styled-components'

//* internal
import { GrayButton, MobileCaseNumberInfo } from '../../atoms'
import CardList from '../CardList'

const MobileBlogResult = ({ blogList, blogCaseNumber }) => {
  const [currentPage, setCurrentPage] = useState(1)

  return (
    <ContainerDiv>
      <MobileCaseNumberInfo caseName={'블로그 사례'} caseNumber={blogCaseNumber} />
      <CardList list={blogList} type={'blog'} />
      <GrayButton
        style={{ margin: '24px 0px' }}
        onClick={() => setCurrentPage(currentPage + 1)}
      >{`블로그 더보기 ${currentPage * 5}/${blogCaseNumber}`}</GrayButton>
    </ContainerDiv>
  )
}

export default MobileBlogResult

const ContainerDiv = styled.div`
  padding: 0px 24px;
`
