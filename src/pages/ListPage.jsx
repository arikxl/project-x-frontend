import React from 'react'
import ProjectList from '../components/ProjectList';
import { useUser } from '@clerk/react';

const ListPage = () => {

    const { user } = useUser();

  return (
      <div>
          <h1 className='my-name'>{user?.firstName }'s Projects</h1>

          <ProjectList showOnlyMine={true} />

        
    </div>
  )
}

export default ListPage