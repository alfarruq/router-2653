import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './Components/Footer'
import Header from './Components/Header'
import Home from './pages/Home/home'
import Muhammad from './pages/Muhammad'
import Doda from './pages/Doda'
import Amir from './pages/Amir/amir'
import Umar from './pages/Doda/Umar/Umar'

function App() {

  return (
    <>
      <Header />

        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/baza' element={<Muhammad/>} />
          <Route path='/doda' element={<Doda/>} />
          <Route path='/biz' element={<Amir/>} />
          <Route path='/maxsulot' element={<Umar/>} />
        </Routes>

      <Footer />
    </>
  )
}

export default App
