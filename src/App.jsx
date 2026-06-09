import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home'
import TopPersonagens from './pages/TopPersonagens'
import Top1 from './pages/Top1'
import Top2 from './pages/Top2'
import Top3 from './pages/Top3'

function App() {

  return (
    <>

      <Header />

      <Routes>

        <Route path='/' element={<Home />} />
        <Route path='/toppersonagens' element={<TopPersonagens />} />
        <Route path='/top1' element={<Top1 />} />
        <Route path='/top2' element={<Top2 />} />
        <Route path='/top3' element={<Top3 />} />

      </Routes>

      <Footer />

    </>
  )
}

export default App
