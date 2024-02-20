import './App.css'
import './assets/fonts/pretendard.css'
import { AllBarLawLogo } from './assets/icons'
import { MAZE_FONT } from './constants/index'

function App() {
  return (
    <div style={{ backgroundColor: 'white' }}>
      <AllBarLawLogo />
      <div style={{ ...MAZE_FONT.BODY_LG_18B }}>ALLBARLAW 초기세팅</div>
    </div>
  )
}

export default App
