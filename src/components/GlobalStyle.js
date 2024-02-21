//* external
import { createGlobalStyle } from 'styled-components'
import { MAZE_COLOR } from '../constants'

const GlobalStyle = createGlobalStyle`
  body {
    background-color: ${MAZE_COLOR.WHITE};
    /* height: 100%; */
    margin: 0;
  }

  * {
-webkit-box-sizing: border-box;
   -moz-box-sizing: border-box;
        box-sizing: border-box;
}
`

export default GlobalStyle
