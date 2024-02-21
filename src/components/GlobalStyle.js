//* external
import { createGlobalStyle } from 'styled-components'
import { MAZE_COLOR } from '../constants'

const GlobalStyle = createGlobalStyle`
  body {
    background-color: ${MAZE_COLOR.WHITE};
    height: 100%;
    margin: 0;
    box-sizing: border-box;
  }
`

export default GlobalStyle
