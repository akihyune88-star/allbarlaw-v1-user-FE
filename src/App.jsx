//* react core

//* external
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

//* internal
import './assets/fonts/pretendard.css'
import { Footer, Header, HistoryBox } from './components/organisms'
import GlobalStyle from './components/GlobalStyle'
import { ROUTES } from './constants'
import { BlogDetail, CaseList, CaseVideo, Main, Search, Intro } from './pages'
import { ScrollToTop } from './components/atoms'
import Modals from './components/atoms/Modal'
import RouteChangeTracker from './RouteChangeTracker'

function App() {
  return (
    <BrowserRouter>
      <RouteChangeTracker />
      <GlobalStyle />
      <ScrollToTop />
      <Modals />
      <div style={{ minHeight: '65vh' }}>
        <Header />
        <Routes>
          <Route path={ROUTES.MAIN} element={<Main />} />
          <Route path={ROUTES.SEARCH} element={<Search />} />
          <Route path={ROUTES.CASE_LIST} element={<CaseList />} />
          <Route path={`${ROUTES.CASE_DETAIL}/:id`} element={<BlogDetail />} />
          <Route path={ROUTES.CASE_VIDEO} element={<CaseVideo />} />
          <Route path={`${ROUTES.CASE_VIDEO}/:id`} element={<CaseVideo />} />
          <Route path={ROUTES.INTRO} element={<Intro />} />
          <Route path='*' element={<Navigate to='/' />} />
        </Routes>
      </div>
      <HistoryBox />
      <Footer />
    </BrowserRouter>
  )
}

export default App
