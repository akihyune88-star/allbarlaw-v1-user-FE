//* react core

//* external
import { BrowserRouter, Route, Routes } from 'react-router-dom'

//* internal
import './App.css'
import './assets/fonts/pretendard.css'
import { Header } from './components/organisms'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>{/* <Route path={routes.HOME} element={<Home />} /> */}</Routes>
    </BrowserRouter>
  )
}

export default App
