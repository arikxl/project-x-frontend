import React from 'react'
import { Link } from 'react-router-dom'
import { Show, SignInButton, UserButton, useUser } from '@clerk/react'
import LoginBtn from './LoginBtn'

const Header = () => {


  const { user } = useUser();

  return (
    <header>
      <Link to={'/'}>
        <div className="logo">PR<span>O</span>JECT X</div>
      </Link>
      <nav>
        <Link to={'/about'} className='menu__link'>ABOUT</Link>
        <Link to={'/create'} className='menu__link'>CREATE</Link>
        <Link to={'/showcase'} className='menu__link'>SHOWCASE</Link>

        {
          user &&
          <Link to={'/list'} className='menu__link'>My Projects</Link>
        }


      </nav>
      <Show when="signed-out">
        <SignInButton mode="modal">
          <div>
            <LoginBtn />
          </div>
        </SignInButton>
      </Show>
      <Show when="signed-in">
        <UserButton afterSignOutUrl="/" />
      </Show>
    </header>
  )
}
export default Header