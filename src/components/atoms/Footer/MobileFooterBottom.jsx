//* react core

//* external
import styled from 'styled-components'

//* internal
import { MAZE_FONT, MAZE_COLOR } from '../../../constants'

const FooterBottomMobile = () => {
  return (
    <ContainerDiv>
      <div>사업자등록번호 : 495-35-01382</div>
      <div
        style={{
          marginBottom: '40px',
        }}
      >
        대표이사 : 이현이
      </div>
      <div
        style={{
          whiteSpace: 'pre-line',
          marginBottom: '25px',
        }}
      >
        {`본 웹사이트는 일반적인 정보 제공 목적으로 제작 및 운영되고 있는 것이며, 법률적 자문이나 해석을 위한 목적이 아닙니다.\n본 웹사이트에서 취득한 정보를 바탕으로 특정 조치를 취하시기 전 반드시 법률전문가와 상담을 진행하시기를 권유 드립니다.\n본 웹사이트에서 취득한 정보로 인해 직간접적인 손해를 입었다고 하더라도 올바로는 어떠한 법적 책임을 지지 않습니다.`}
      </div>
      <div>컨텐츠 제휴 문의 : master@allbalaw.co.kr</div>
      <div
        style={{
          marginBottom: '18px',
        }}
      ></div>
      <div style={{ margin: 0 }}>@Allbarolaw Corp.</div>
    </ContainerDiv>
  )
}

export default FooterBottomMobile

const ContainerDiv = styled.div`
  ${MAZE_FONT.CAPTION_LG_14R}
  color: ${MAZE_COLOR.WHITE};
`
