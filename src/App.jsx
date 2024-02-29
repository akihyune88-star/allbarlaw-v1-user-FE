//* react core

//* external
import { BrowserRouter, Route, Routes } from 'react-router-dom'

//* internal
import './assets/fonts/pretendard.css'
import { Footer, Header } from './components/organisms'
import GlobalStyle from './components/GlobalStyle'
import { ROUTES } from './constants'
import { Main, MobileSearch } from './pages'

function App() {
  return (
    <BrowserRouter>
      <GlobalStyle />
      <div style={{ minHeight: '65vh' }}>
        <Header />
        <Routes>
          {/* <Route path={ROUTES.INTRO} element={<Home />} />
        <Route path={ROUTES.CASELIST} element={<Home />} />
        <Route path={ROUTES.CASEVIDEO} element={<Home />} /> */}
          <Route path={ROUTES.MAIN} element={<Main />} />
          <Route path={ROUTES.SEARCHMOBILE} element={<MobileSearch />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  )
}

export default App
