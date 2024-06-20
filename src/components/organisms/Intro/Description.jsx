import React from 'react'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { introQuestionWeb, introQuestionMobile } from '../../../assets/images'
import { useMediaQuery } from '../../../hooks'

const Description = () => {
  const { isMobile } = useMediaQuery()

  return (
    <ContainerDiv>
      <DescriptionTextP>
        {`법률 문제를 맞닥뜨린 사람들은 검색을 통해 해결방안이나 대처법을 찾고자 합니다.\n하지만 실제로 사용자들이 접하게 되는 것은 광고이거나 부정확한 정보들이 대부분입니다.\n\n실제로 나에게 유용하거나 도움이 될 수 있는 정보를 찾으려면 재검색, 또 재검색을 해야합니다.\n올바로는 나에게 딱 필요한 법률 정보만을 선별하여 제공합니다.`}
      </DescriptionTextP>
      {!isMobile && <SparatorDiv />}
      <Image src={isMobile ? introQuestionMobile : introQuestionWeb} alt='intro-image' />
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 30px 0;

  ${MEDIA_QUERY.mobile} {
    padding: 80px 13px;
  }
`

const DescriptionTextP = styled.p`
  ${MAZE_FONT.HEADING_SM_20B};
  padding: 80px 0;
  white-space: pre-wrap;
  text-align: center;

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.BODY_LG_18B}
    padding-bottom: 110px;
  }
`

const SparatorDiv = styled.div`
  height: 1px;
  background-color: ${MAZE_COLOR.GREY50};
`

const Image = styled.img`
  width: 100%;
  padding: 100px 0;

  ${MEDIA_QUERY.mobile} {
    padding: 66px 0 100px;
  }
`

export default Description
