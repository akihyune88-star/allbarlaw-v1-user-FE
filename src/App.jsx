//* react core

//* external
import { BrowserRouter, Route, Routes } from 'react-router-dom'

//* internal
import './assets/fonts/pretendard.css'
import { Footer, Header } from './components/organisms'
import GlobalStyle from './components/GlobalStyle'
import { ROUTES } from './constants'
import { BlogDetail, CaseList, CaseVideo, Main, MobileSearch, VideoDetail, Intro } from './pages'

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
          <Route path={ROUTES.BLOG_DETAIL} element={<BlogDetail />} />
          <Route path={ROUTES.CASE_VIDEO} element={<CaseVideo />} />
          <Route path={ROUTES.INTRO} element={<Intro />} />
          <Route path={ROUTES.VIDEO_DETAIL} element={<VideoDetail />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  )
}

export default App
