import React from 'react'
import ProjectList from '../components/ProjectList'
import Hero from '../components/Hero';

const Home = () => {
  return (
    <main>
      <Hero />

      <ProjectList showOnlyMine={false} />

    </main>
  )
}

export default Home