//* external
import styled from 'styled-components'
import { useSnapshot } from 'valtio'

//* internal
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { VALTIO } from '../../../constants/valtio'
import { CloseIcon } from '../../../assets/icons'

const ShareBox = ({ toggle, setToggle }) => {
  const { source } = useSnapshot(VALTIO.DETAIL_CASE)

  const handleOutsideClick = e => {
    e.stopPropagation()
    setToggle({ ...toggle, share: false })
  }

  const handleCopyClipBoard = () => {
    try {
      navigator.clipboard.writeText(source)
      alert('클립보드에 복사되었습니다.')
    } catch (error) {
      alert('클립보드 복사에 실패하였습니다.')
    }
  }

  return (
    <>
      <BackgroundDiv onClick={handleOutsideClick} $isClicked={toggle.share} />
      <ContainerDiv>
        <ContentWrapDiv>
          <CloseIcon
            style={{ position: 'absolute', top: '20px', right: '22px', cursor: 'pointer' }}
            onClick={() =>
              setToggle({
                fontSetting: false,
                share: false,
              })
            }
          />
          <p style={MAZE_FONT.HEADING_SM_20B}>공유하기</p>
          <ShareWrapDiv>
            <SourceTextDiv>{source}</SourceTextDiv>
            <Button onClick={handleCopyClipBoard}>복사</Button>
          </ShareWrapDiv>
        </ContentWrapDiv>
      </ContainerDiv>
    </>
  )
}

export default ShareBox

const BackgroundDiv = styled.div`
  position: fixed;
  width: 100vw;
  height: 100vh;
  left: 0;
  top: 0;
  z-index: 40;

  display: ${({ $isClicked }) => ($isClicked ? 'block' : 'none')};
`

const ContainerDiv = styled.div`
  position: absolute;
  top: 80px;
  right: 0;
  border-radius: 15px;
  background-color: #f5f5f5;
  border: 1px solid ${MAZE_COLOR.GREY100};
  box-shadow: 2px 4px 9px 0px #0000002e;
  z-index: 50;

  ${MEDIA_QUERY.mobile} {
    top: 58px;
    right: 20px;
  }
`

const ContentWrapDiv = styled.div`
  padding: 35px 22px 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 14px;
  position: relative;
`

const ShareWrapDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
`

const SourceTextDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16M}
  color: #464646;
  padding: 12px 10px;
  background-color: ${MAZE_COLOR.WHITE};
  border-radius: 10px;
  width: 205px;
  box-sizing: border-box;
  white-space: nowrap;
  overflow-x: auto;
  overflow-y: hidden;
  text-overflow: ellipsis;
  word-break: break-word;
  display: flex;
  align-items: center;
`

const Button = styled.button`
  ${MAZE_FONT.BODY_SM_16M}
  background-color: ${MAZE_COLOR.MAIN_GREEN};
  color: ${MAZE_COLOR.WHITE};
  border-radius: 10px;
  padding: 13px 18px;
`
