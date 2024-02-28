//* react core

//* external
import styled from 'styled-components'

//* internal
import { MAZE_FONT, MAZE_COLOR } from '../../../constants'

const FooterBottomMobile = () => {
  return (
    <ContainerDiv>
      <div
        style={{
          whiteSpace: 'pre-line',
          marginBottom: '40px',
          lineHeight: '7px',
        }}
      >
        {`
          사업자등록번호 : 000-00-00000\n
          대표이사 : 이요민\n
          주소 : 서울시 서초구 서초동 123, 2층
        `}
      </div>
      <div
        style={{
          whiteSpace: 'no-wrap',
          marginBottom: '25px',
          lineHeight: '14px',
        }}
      >
        {`본 사이트는 포털사이트에 공개된 컨텐츠를 기반으로 전제된 정보를 전달하기 위해 운영중 입니다. 해당 정보는 법률적 자문이나 해석을 위하여 제공되는 것이 아닙니다. 사이트에서 취득한 정보로 통해 사건 해결 사례를 보여주는 것이며, 해당 해결 사례가 항상 동일하지 않음을 유의하시기 바랍니다. 
        본사이트의 해결사례를 통해 직접 또는 간접적인 손해를 입었다 하더라도, ㈜올바로는 어떠한 법적 책임을 지지 않습니다. 정확한 사건 해결을 위해서는 변호사와 직접 상담을 진행하시고 해결하시기 바랍니다.`}
      </div>
      <div
        style={{
          whiteSpace: 'pre-line',
          marginBottom: '18px',
          lineHeight: '7px',
        }}
      >
        {`
          컨텐츠 제휴 문의 : master@allbalaw.co.kr \n
          고객문의 : cs@allbalaw.co.kr
        `}
      </div>
      <div style={{ marginBottom: '18px' }}>이용약관</div>
      <div style={{ margin: 0 }}>@Allbarolaw Corp.</div>
    </ContainerDiv>
  )
}

export default FooterBottomMobile

const ContainerDiv = styled.div`
  font-family: Pretendard;
  color: ${MAZE_COLOR.WHITE};
  font-weight: 500;
  font-size: 10px;
`
