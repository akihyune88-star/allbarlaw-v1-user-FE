import './App.css'
import './assets/fonts/pretendard.css'
import { AllBarLawLogo } from './assets/icons'
import { MAZE_FONT } from './constants/index'

function App() {
  return (
    <div style={{ backgroundColor: 'white' }}>
      <AllBarLawLogo />
      <p className='text-3xl font-bold underline'>Hello world!</p>
    </div>
  )
}

export default App
