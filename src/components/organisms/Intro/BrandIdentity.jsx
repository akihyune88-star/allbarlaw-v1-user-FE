//* react core

//* external
import styled from 'styled-components'

//* internal
import { useMediaQuery } from '../../../hooks'
import { MEDIA_QUERY, MAZE_FONT, MAZE_COLOR } from '../../../constants'
import { AllBarLawLogoMid } from '../../../assets/icons'

const BrandIdentity = () => {
  const { isMobile } = useMediaQuery()

  return (
    <ContainerDiv>
      <TextWrapperDiv>
        <div style={{ ...(isMobile ? MAZE_FONT.CAPTION_LG_14B : MAZE_FONT.HEADING_LG_24B) }}>Brand Identity</div>
        <div style={{ ...(isMobile ? MAZE_FONT.CAPTION_SM_12M : MAZE_FONT.BODY_LG_18M) }}>
          올바로 로고 아이덴티티 정보를 여기에 적습니다.
        </div>
      </TextWrapperDiv>
      <IconWrapperDiv>
        <AllBarLawLogoMid width={isMobile ? 176 : 590} height={isMobile ? 64 : 214} color={MAZE_COLOR.MAIN_GREEN} />
      </IconWrapperDiv>
    </ContainerDiv>
  )
}

export default BrandIdentity

const ContainerDiv = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: rgba(8, 172, 4, 0.05);
  padding: 61px 0px;
  gap: 64px;

  ${MEDIA_QUERY.mobile} {
    padding: 40px 0px;
    gap: 20px;
  }
`

const TextWrapperDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;

  ${MEDIA_QUERY.mobile} {
    gap: 8px;
  }
`

const IconWrapperDiv = styled.div`
  width: 80%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${MAZE_COLOR.WHITE};
  padding: 93px 0px;

  ${MEDIA_QUERY.mobile} {
    padding: 27.9px 0px;
  }
`
