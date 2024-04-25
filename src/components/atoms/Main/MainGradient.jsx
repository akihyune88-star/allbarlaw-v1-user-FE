//* react core

//* external
import styled from 'styled-components'

//* internal
import { MainBackground } from '../../../assets/images'
import { BREAK_POINT, MAZE_COLOR, MAZE_FONT } from '../../../constants'

const MainGradient = () => {
  return (
    <ImageDiv>
      <p>당신의 억울함, 올바로!</p>
    </ImageDiv>
  )
}

export default MainGradient

const ImageDiv = styled.div`
  ${MAZE_FONT.TITLE_LG_36B}
  font-size: 50px;
  width: 100%;
  padding-top: 150px;
  height: 405px;
  background-image: url(${MainBackground});
  display: flex;
  justify-content: center;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  text-shadow:
    0px 0px 4px rgba(0, 0, 0, 0.1),
    0px 4px 6px rgba(0, 0, 0, 0.12);
  color: ${MAZE_COLOR.WHITE};

  @media (max-width: ${BREAK_POINT.MOBILE}px) {
    font-size: 16px;
    align-items: center;
    margin: 0 auto;
    height: 175px;
    padding-top: 75px;
  }
`
