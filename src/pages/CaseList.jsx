import React from 'react'
import { AccordionItem, PageInfo } from '../components/atoms'
import { CaseListInfo } from '../assets/images'
import { styled } from 'styled-components'
import { AccordionMenu } from '../components/organisms'
import { useMediaQuery, useGetCategory } from '../hooks'

const CaseList = () => {
  const { isMobile } = useMediaQuery()
  return (
    <ContainerDiv>
      <PageInfo
        imageUrl={CaseListInfo}
        titleText='정제된 법률정보 사례 모음'
        descText={`올바로에서 엄선한 유사사례 입니다.\n나와 비슷한 사례를 찾아보고 해결방법을 확인하세요`}
        style={{
          gridColumn: '1 / 3',
        }}
      />
      {isMobile || <AccordionMenu />}
      <div>kdkdkdk</div>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  display: grid;
  grid-template-columns: repeat(2, auto);
  grid-template-rows: repeat(2, auto);
`

export default CaseList
