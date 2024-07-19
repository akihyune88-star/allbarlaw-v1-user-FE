//* external
import styled from 'styled-components'
import { useSnapshot } from 'valtio'
import map from 'lodash/map'

//* internal
import { VALTIO } from '../../../constants/valtio'
import { MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'

const FontSizeSetting = () => {
  //* 폰트 기본은 16px
  const { fontSize } = useSnapshot(VALTIO.DETAIL_CASE)

  const handleChangeFontSize = size => {
    VALTIO.DETAIL_CASE.fontSize = size
  }

  return (
    <ContainerDiv>
      <TitleDiv>글자크기 설정</TitleDiv>
      {map(fontSizes, (size, index) => (
        <OptionWrapDiv key={index} onClick={() => handleChangeFontSize(size.value)}>
          <CircleDiv $selected={fontSize === size.value} $isLast={index === 4}>
            <LabelDiv $selected={fontSize === size.value} $fontSize={size.value}>
              가
            </LabelDiv>
          </CircleDiv>
          <TextDiv>{size.LabelDiv}</TextDiv>
        </OptionWrapDiv>
      ))}
    </ContainerDiv>
  )
}

export default FontSizeSetting

const fontSizes = [
  { LabelDiv: '가장작게', value: 0 },
  { LabelDiv: '작게', value: 1 },
  { LabelDiv: '보통', value: 2 },
  { LabelDiv: '크게', value: 3 },
  { LabelDiv: '아주크게', value: 4 },
]

const ContainerDiv = styled.div`
  display: flex;
  align-items: center;
  border-radius: 50px;
  background-color: rgba(255, 255, 255, 0.7);
  padding: 5px 10px;

  ${MEDIA_QUERY.mobile} {
    padding: 5px;
    border-radius: 30px;
  }
`

const TitleDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16B}
  color: ${MAZE_COLOR.BLACK};

  ${MEDIA_QUERY.mobile} {
    font-size: 10px;
    font-family: 'Pretandard';
  }
`

const OptionWrapDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 15px;
  cursor: pointer;

  ${MEDIA_QUERY.mobile} {
    margin: 0 5px;
  }
`

const CircleDiv = styled.div`
  width: 35px;
  height: 35px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${({ $selected }) => ($selected ? '#35CAB4' : MAZE_COLOR.GREY400)};
  transition: background-color 0.3s;
  border: 3px solid ${MAZE_COLOR.WHITE};
  position: relative;

  ${MEDIA_QUERY.mobile} {
    width: 20px;
    height: 20px;
    border: 2px solid ${MAZE_COLOR.WHITE};
  }

  &:not(:last-child)::after {
    content: '';
    position: absolute;
    top: 50%;
    right: -40px;
    width: 40px;
    height: 2px;
    background: ${MAZE_COLOR.WHITE};

    ${MEDIA_QUERY.mobile} {
      right: -33px;
      width: 33px;
    }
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
  font-size: ${({ $fontSize }) => 12 + $fontSize}px;
  font-weight: 700;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  line-height: 35px;
  color: ${({ $selected }) => ($selected ? MAZE_COLOR.BLACK : MAZE_COLOR.WHITE)};

  ${MEDIA_QUERY.mobile} {
    font-size: ${({ $fontSize }) => 7 + $fontSize}px;
    line-height: 20px;
  }
`

const TextDiv = styled.div`
  ${MAZE_FONT.CAPTION_LG_14M}
  margin-top: 5px;
  color: ${MAZE_COLOR.BLACK};

  ${MEDIA_QUERY.mobile} {
    font-family: 'Pretandard';
    font-size: 7px;
    margin-top: 3px;
    white-space: pre-wrap;
  }
`
