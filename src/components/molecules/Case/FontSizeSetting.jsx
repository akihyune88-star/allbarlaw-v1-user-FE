//* external
import styled from 'styled-components'
import { useSnapshot } from 'valtio'
import map from 'lodash/map'

//* internal
import { VALTIO } from '../../../constants/valtio'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'

const FontSizeSetting = ({ toggle, setToggle }) => {
  //* 폰트 기본은 16px
  const { fontSize } = useSnapshot(VALTIO.DETAIL_CASE)

  const handleOutsideClick = e => {
    e.stopPropagation()
    setToggle({ ...toggle, fontSetting: false })
  }

  const handleChangeFontSize = size => {
    if (size < 0 || size > 4) return
    VALTIO.DETAIL_CASE.fontSize = size
    localStorage.setItem('fontSize', size)
    setToggle({
      fontSetting: false,
      share: false,
    })
  }

  return (
    <>
      <BackgroundDiv onClick={handleOutsideClick} $isClicked={toggle.fontSetting} />
      <ContainerDiv>
        {map(fontSizes, (size, index) => (
          <OptionWrapDiv key={index} onClick={() => handleChangeFontSize(size.value)} $value={size.value}>
            <CircleDiv $selected={fontSize === size.value} $isLast={index === 4}>
              <LabelDiv $selected={fontSize === size.value} $fontSize={size.value}>
                가
              </LabelDiv>
            </CircleDiv>
            <TextDiv>{size.LabelDiv}</TextDiv>
          </OptionWrapDiv>
        ))}
      </ContainerDiv>
    </>
  )
}

export default FontSizeSetting

const fontSizes = [
  { LabelDiv: '작게', value: 0 },
  { LabelDiv: '보통', value: 1 },
  { LabelDiv: '크게', value: 2 },
  { LabelDiv: '아주크게', value: 3 },
  { LabelDiv: '최대크게', value: 4 },
]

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
  display: flex;
  align-items: center;
  border-radius: 15px;
  background-color: #f5f5f5;
  border: 1px solid ${MAZE_COLOR.GREY100};
  padding: 20px 16px;
  box-shadow: 2px 4px 9px 0px #0000002e;
  z-index: 50;

  ${MEDIA_QUERY.mobile} {
    top: 58px;
    right: 20px;
  }
`

const OptionWrapDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  margin-right: ${({ $value = 0 }) => ($value < 3 ? '17px' : $value < 4 ? '24px' : '0px')};
`

const CircleDiv = styled.div`
  position: relative;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${({ $selected }) => ($selected ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.WHITE)};
  transition: background-color 0.3s;
  border: 1px solid #e8e8e8;
  box-shadow: ${({ $selected }) => $selected && '0px 0px 4px 0px #08AC0480'};

  &:not(:last-child)::after {
    content: '';
    position: absolute;
    top: 50%;
    right: -50px;
    width: 50px;
    height: 4px;
    background: #d9d9d9;
  }
  ${({ $isLast }) =>
    $isLast &&
    `
    &:after {
      display: none;
    }
  `}
`

const LabelDiv = styled.div`
  font-family: 'Pretandard';
  font-size: ${({ $fontSize }) => 14 + $fontSize * 2}px;
  font-weight: 700;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  line-height: 23px;
  color: ${({ $selected }) => ($selected ? MAZE_COLOR.WHITE : MAZE_COLOR.GREY300)};
  transition: color 0.3s;
`

const TextDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16M}
  margin-top: 8px;
  color: ${MAZE_COLOR.BLACK};

  ${MEDIA_QUERY.mobile} {
    font-family: 'Pretandard';
    font-size: 12px;
    white-space: pre-wrap;
  }
`
