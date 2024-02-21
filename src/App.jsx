//* react core

//* external
import { BrowserRouter, Route, Routes } from 'react-router-dom'

//* internal
import './assets/fonts/pretendard.css'
import { Header } from './components/organisms'
import GlobalStyle from './components/GlobalStyle'

function App() {
  return (
    <BrowserRouter>
      <GlobalStyle />
      <Header />
      <Routes>{/* <Route path={routes.HOME} element={<Home />} /> */}</Routes>
    </BrowserRouter>
  )
}

export default App
