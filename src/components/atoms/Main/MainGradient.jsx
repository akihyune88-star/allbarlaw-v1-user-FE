//* react core

//* external
import styled from 'styled-components'
import { ReactTyped } from 'react-typed'

//* internal
import { MainBackground } from '../../../assets/images'
import { BREAK_POINT, MAZE_COLOR, MAZE_FONT, MEDIA_QUERY } from '../../../constants'
import { useSnapshot } from 'valtio'
import { VALTIO } from '../../../constants/valtio'
import _ from 'lodash'

const MainGradient = () => {
  const { ads } = useSnapshot(VALTIO.CATEGOTY)

  const advertisement = _.isEmpty(ads) ? [{ text: '당신의 법률문제 올바로' }] : ads
  return (
    <ImageDiv>
      <ReactTyped
        strings={advertisement.map(textArr => textArr.text)}
        backDelay={3000}
        typeSpeed={60}
        backSpeed={50}
        attr='placeholder'
        loop
      >
        <input type='text' readOnly style={{ cursor: 'auto' }} />
      </ReactTyped>
    </ImageDiv>
  )
}

export default MainGradient

const ImageDiv = styled.div`
  width: 100%;
  padding-top: 150px;
  height: 405px;
  background-image: url(${MainBackground});
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  text-shadow: 0px 0px 4px rgba(0, 0, 0, 0.1), 0px 4px 6px rgba(0, 0, 0, 0.12);
  color: ${MAZE_COLOR.WHITE};

  input {
    ${MAZE_FONT.TITLE_LG_36B}
    background: transparent;
    border: none;
    outline: none;
    caret-color: transparent;
    width: 100%;

    &::placeholder {
      color: ${MAZE_COLOR.WHITE};
      text-align: center;
    }

    ${MEDIA_QUERY.mobile} {
      font-size: 16px;
    }
  }

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    align-items: center;
    padding-top: 140px;
    margin: 0 auto;
    height: 200px;
  }
`
