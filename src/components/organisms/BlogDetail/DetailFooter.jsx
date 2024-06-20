import React from 'react'
import { styled } from 'styled-components'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { useMediaQuery } from '../../../hooks'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../../constants/valtio'

const DetailFooter = () => {
  const { source } = useSnapshot(VALTIO.DETAIL_CASE)

  const openBlogLink = () => {
    // window.open(source, '_blank')
    window.open('https://www.naver.com/', '_blank')
  }
  return (
    <ContainerDiv>
      <ContentDiv>
        <DescriptionTextP>
          AI기술을 이용하여 핵심내용만 요약한 법률 정보입니다.{'\n'}
          요약되는 과정에서 부정확한 정보가 포함될 수 있으니,{'\n'}
          정확한 법률정보는 해당 블로그를 방문하거나 변호사 상담을 통해 확인하시기 바랍니다.
        </DescriptionTextP>
        <Button onClick={openBlogLink}>블로그 바로가기</Button>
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
  justify-content: space-between;
  padding: 24px 0;

  ${MEDIA_QUERY.mobile} {
    padding: 24px;
  }
`

const DescriptionTextP = styled.p`
  ${MAZE_FONT.CAPTION_LG_14M}
  color: ${MAZE_COLOR.GREY500};
  white-space: pre;

  ${MEDIA_QUERY.mobile} {
    font-size: 12px;
  }
`

const Button = styled.button`
  ${MAZE_FONT.CAPTION_LG_14M}
  background-color: ${MAZE_COLOR.MAIN_GREEN};
  color: ${MAZE_COLOR.WHITE};
  border-radius: 4px;
  padding: 8px 12px;

  ${MEDIA_QUERY.mobile} {
    font-size: 18px;
    position: fixed;
    left: 0;
    bottom: 0;
    width: 100%;
    padding: 22.5px 0;
    border-radius: 0px;
  }
`

export default DetailFooter
