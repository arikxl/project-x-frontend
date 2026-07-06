import { Outlet, Route, Router, Routes } from 'react-router-dom'


import './arik.css'
import Home from './pages/Home'
import Header from './components/Header'
import ListPage from './pages/ListPage';
import AboutPage from './pages/AboutPage'
import ProjectDetails from './pages/ProjectDetails'
import CreateProjectPage from './pages/CreateProjectPage'
import ShowcasePage from './pages/ShowcasePage';
import { useEffect, useState } from 'react';

function App() {

  // const [favorites, setFavorites] = useState(() => {
  //   return JSON.parse(localStorage.getItem('my-favs1')) || [];
  // });

  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("my-favs1")) || [];
  });

  useEffect(() => {
    localStorage.setItem('my-favs1', JSON.stringify(favorites));
  }, [favorites]);

  return (
    <>
      <Header />
      <Routes>
        <Route element={<Outlet context={{ favorites, setFavorites }} />}>
          <Route path='/' exact element={<Home /> } />
          <Route path='/about' element={< AboutPage />} />
          <Route path='/list' element={< ListPage />} />
          <Route path='/favorites' element={<ListPage showOnlyFavorites={true} />} />          <Route path='/showcase' element={< ShowcasePage />} />
          
          <Route path='/create' element={< CreateProjectPage />} />
          <Route path="/edit/:id" element={<CreateProjectPage />} />

          <Route path='/project/:id' element={< ProjectDetails /> } />
        </Route>

      </Routes>

     
    </>
  )
}

export default App
