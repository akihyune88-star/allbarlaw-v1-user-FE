//* react core

//* external
import styled from 'styled-components'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { useMediaQuery } from '../../../hooks'

const AllBarLawDotCom = () => {
  const { isMobile } = useMediaQuery()

  return (
    <ContainerDiv>
      <div style={{ ...(isMobile ? MAZE_FONT.CAPTION_SM_12M : MAZE_FONT.HEADING_SM_20B) }}>
        대한민국의 올바른 법률정보를 찾아주는 포털
      </div>
      <div style={{ ...(isMobile ? MAZE_FONT.HEADING_LG_24B : MAZE_FONT.TITLE_LG_36B), color: MAZE_COLOR.MAIN_GREEN }}>
        올바로닷컴
      </div>
      <TextWrapperDiv
        style={{ ...(isMobile ? MAZE_FONT.CAPTION_SM_12M : MAZE_FONT.HEADING_LG_24B), color: MAZE_COLOR.MAIN_GREEN }}
      >
        <div>수많은 정보를 요약해서</div>
        <div>필요한 법률사례를 찾아서 도와드립니다.</div>
      </TextWrapperDiv>
    </ContainerDiv>
  )
}

export default AllBarLawDotCom

const ContainerDiv = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 64px 0px;
  gap: 18px;

  ${MEDIA_QUERY.mobile} {
    padding: 24px 0px;
    gap: 8px;
  }
`

const TextWrapperDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`
