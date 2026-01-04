import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'
import Mu from './components/Mui'
import Fo from './components/Form'
import View from './Pages/View'
import Edit from './Pages/Edit'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Add from './Pages/Add'
import { ToastContainer, toast } from 'react-toastify';
function App() {
  const [count, setCount] = useState(0)
  return (
    <>
    <ToastContainer />
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<View/>}/>
        <Route path='/add' element={<Add/>}/>
        <Route path='/edit/:id' element={<Edit/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
