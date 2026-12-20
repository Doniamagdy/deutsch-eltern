
import { Route , Routes } from 'react-router-dom'
import './App.css'
import Layout from './shared/components/layout/Layout'
import Home from './components/Home/Home'
import Hase from './components/Hase/Hase'
import Spiele from './components/Spiele/Spiele'
import Dino from './components/Dino/Dino'
import Schneemann from './components/Schneemann/Schneemann'
import SchneemannScene from './components/SchneemannScene/SchneemannScene'

function App() {

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
         <Route path="/wo-ist-mein-hase" element={<Hase />} />
         <Route path="/spiele" element={<Spiele />} />
                  <Route path="/dino-lies" element={<Dino/>} />
                  <Route path="/schneemann" element={<Schneemann/>} />
                  <Route path="/schneemann-des" element={<SchneemannScene/>} />

      </Route>
    </Routes>
  )
}

export default App
