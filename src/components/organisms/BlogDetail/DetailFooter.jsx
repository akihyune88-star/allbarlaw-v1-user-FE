import React from 'react'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'

const DetailFooter = () => {
  return (
    <ContainerDiv>
      <ContentDiv>
        <DescriptionTextP>
          AI기술을 이용하여 핵심내용만 요약한 법률 정보입니다.{'\n'}
          정확한 정보는 해당 블로그 방문을 통해 사례를 확인하시기 바랍니다.
        </DescriptionTextP>
      </ContentDiv>
    </ContainerDiv>
  )
}

const ContainerDiv = styled.div`
  background-color: ${MAZE_COLOR.GREY50};
`

const ContentDiv = styled.div`
  display: flex;
  max-width: 1200px;
  margin: 0 auto;
  justify-content: center;
  align-items: center;
  padding: 24px 0;

  ${MEDIA_QUERY.mobile} {
    justify-content: flex-start;
    padding: 24px;
  }
`

const DescriptionTextP = styled.p`
  ${MAZE_FONT.CAPTION_SM_12M}
  color: ${MAZE_COLOR.GREY500};
  white-space: pre;

  ${MEDIA_QUERY.mobile} {
    font-size: 10px;
    white-space: pre-wrap;
  }
`

export default DetailFooter
