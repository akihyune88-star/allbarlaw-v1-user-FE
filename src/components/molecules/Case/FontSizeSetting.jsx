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
    localStorage.setItem('fontSize', size)
  }

  return (
    <ContainerDiv>
      <TitleDiv>글자크기</TitleDiv>
      {map(fontSizes, (size, index) => (
        <OptionWrapDiv key={index} onClick={() => handleChangeFontSize(size.value)}>
          <CircleDiv $selected={fontSize === size.value} $isLast={index === 4} $size={index} />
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
  border-radius: 20px;
  background-color: rgba(255, 255, 255, 0.65);
  padding: 10px 20px;

  ${MEDIA_QUERY.mobile} {
    padding: 8px 17px;
  }
`

const TitleDiv = styled.div`
  ${MAZE_FONT.BODY_SM_16B}
  color: ${MAZE_COLOR.BLACK};

  ${MEDIA_QUERY.mobile} {
    ${MAZE_FONT.CAPTION_SM_12B}
  }
`

const OptionWrapDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 11px;
  cursor: pointer;

  ${MEDIA_QUERY.mobile} {
    margin: 0 9px;
  }
`

const CircleDiv = styled.div`
  width: ${({ $size }) => 16 + $size * 2}px;
  height: ${({ $size }) => 16 + $size * 2}px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${({ $selected }) => ($selected ? MAZE_COLOR.MAIN_GREEN : MAZE_COLOR.WHITE)};
  transition: background-color 0.3s;
  position: relative;

  ${MEDIA_QUERY.mobile} {
    width: ${({ $size }) => 14 + $size * 2}px;
    height: ${({ $size }) => 14 + $size * 2}px;
  }

  &:not(:last-child)::after {
    content: '';
    position: absolute;
    top: 50%;
    right: -45px;
    width: 45px;
    height: 0;
    border-top: 2px solid rgba(255, 255, 255, 0.6);
    transform: translateY(-50%);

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

const TextDiv = styled.div`
  ${MAZE_FONT.CAPTION_LG_14M}
  margin-top: 5px;
  color: ${MAZE_COLOR.BLACK};

  ${MEDIA_QUERY.mobile} {
    font-family: 'Pretandard';
    font-size: 10px;
    margin-top: 3px;
    white-space: pre-wrap;
  }
`
