import { Route, Router, Routes } from 'react-router-dom'

import './App.css'
import './App2.css'
import Home from './pages/Home'
import Header from './components/Header'
import ListPage from './pages/ListPage';
import AboutPage from './pages/AboutPage'
import ProjectDetails from './pages/ProjectDetails'
import CreateProjectPage from './pages/CreateProjectPage'
import ShowcasePage from './pages/ShowcasePage';

function App() {

  return (
    <>
      <Header />
      
      <Routes>
        <Route path='/' exact element={<Home /> } />
        <Route path='/about' element={< AboutPage />} />
        <Route path='/list' element={< ListPage />} />
        <Route path='/showcase' element={< ShowcasePage />} />
        
        <Route path='/create' element={< CreateProjectPage />} />
        <Route path="/edit/:id" element={<CreateProjectPage />} />

        <Route path='/project/:id' element={< ProjectDetails /> } />

      </Routes>

     
    </>
  )
}

export default App
