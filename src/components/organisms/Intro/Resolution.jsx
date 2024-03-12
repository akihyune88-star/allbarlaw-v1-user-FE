//* react core

//* external
import styled from 'styled-components'

//* internal
import { useMediaQuery } from '../../../hooks'
import { MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { ResolutionVer } from '../../atoms'

const Resolution = () => {
  const { isMobile } = useMediaQuery()

  return (
    <ContainerDiv>
      <TitleDiv $isMobile={isMobile}>올바로는 앞으로 법률전문 포털사이트로 역사를 만들 예정입니다.</TitleDiv>
      <ResolutionWrapperDiv>
        {RESOLUTION.map((item, index) => (
          <ResolutionItemDiv key={item.ver}>
            <ResolutionVer index={index}>{item.ver}</ResolutionVer>
            <ContentDiv $isMobile={isMobile}>{item.content}</ContentDiv>
          </ResolutionItemDiv>
        ))}
      </ResolutionWrapperDiv>
    </ContainerDiv>
  )
}

export default Resolution

const RESOLUTION = [
  { ver: 'Ver. 1.0', content: '비회원제 법률정보 AI 포털사이트' },
  { ver: 'Ver. 2.0', content: '누구나 사례를 등록하여 올바로AI를 이용한 요약이 가능합니다.' },
  { ver: 'Ver. 3.0', content: '법률정보 포털 스토어를 이용한 플랫폼을 만들 예정입니다.' },
]

const ContainerDiv = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 80px 0px;
  gap: 40px;

  ${MEDIA_QUERY.mobile} {
    padding: 40px 24px;
    gap: 32px;
  }
`

const TitleDiv = styled.div`
  ${({ $isMobile }) => ($isMobile ? MAZE_FONT.BODY_LG_18B : MAZE_FONT.TITLE_SM_30B)};
  white-space: 'no-wrap';
`

const ResolutionWrapperDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 24px;

  ${MEDIA_QUERY.mobile} {
    gap: 16px;
  }
`

const ResolutionItemDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  flex: 1;

  ${MEDIA_QUERY.mobile} {
    gap: 16px;
  }
`

const ContentDiv = styled.div`
  ${({ $isMobile }) => ($isMobile ? MAZE_FONT.CAPTION_SM_12M : MAZE_FONT.HEADING_LG_24M)};
  white-space: 'no-wrap';
  flex: 2;
`
