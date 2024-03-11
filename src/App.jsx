//* react core

//* external
import { BrowserRouter, Route, Routes } from 'react-router-dom'

//* internal
import './assets/fonts/pretendard.css'
import { Footer, Header } from './components/organisms'
import GlobalStyle from './components/GlobalStyle'
import { ROUTES } from './constants'
import { CaseList, CaseVideo, Intro, Main, MobileSearch } from './pages'

function App() {
  return (
    <BrowserRouter>
      <GlobalStyle />
      <div style={{ minHeight: '65vh' }}>
        <Header />
        <Routes>
          <Route path={ROUTES.MAIN} element={<Main />} />
          <Route path={ROUTES.SEARCHMOBILE} element={<MobileSearch />} />
          <Route path={ROUTES.CASE_LIST} element={<CaseList />} />
          <Route path={ROUTES.CASE_VIDEO} element={<CaseVideo />} />
          <Route path={ROUTES.INTRO} element={<Intro />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  )
}

export default App
