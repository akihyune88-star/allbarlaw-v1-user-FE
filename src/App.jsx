//* react core

//* external
import { BrowserRouter, Route, Routes } from 'react-router-dom'

//* internal
import './assets/fonts/pretendard.css'
import { Footer, Header } from './components/organisms'
import GlobalStyle from './components/GlobalStyle'
import { ROUTES } from './constants'
import { Main } from './pages'

function App() {
  return (
    <BrowserRouter>
      <GlobalStyle />
      <Header />
      <Routes>
        {/* <Route path={ROUTES.INTRO} element={<Home />} />
        <Route path={ROUTES.CASELIST} element={<Home />} />
        <Route path={ROUTES.CASEVIDEO} element={<Home />} /> */}
        <Route path={ROUTES.MAIN} element={<Main />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
