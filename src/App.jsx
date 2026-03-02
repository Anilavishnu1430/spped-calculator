
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Speed from './pages/Speed'

import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  

  return (
    <>
      <Routes>
        <Route path='/' element={<Speed/>}/>
      </Routes>
    </>
  )
}

export default App
