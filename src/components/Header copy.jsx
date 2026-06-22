import React from 'react'
import LoginBtn from './LoginBtn'
import { Link } from 'react-router-dom'
import { Show, SignInButton, UserButton } from '@clerk/react'

const Header = () => {
  return (
    <header>
      <Link to='/'>
        <div className='logo'>
          Pr
          <span>o</span>
          jectX
        </div>
      </Link>

      <nav>
        <Link to='/about' className="menu__link">
          About
        </Link>
        <Link to='create' className="menu__link">
          Create
        </Link>
      </nav>

      {/* יוצג רק כשהמשתמש מנותק */}
      <Show when="signed-out">
        <SignInButton mode="modal">
          {/* עטפתי את הכפתור שלך כדי שבלחיצה עליו יפתח ה-Modal של Clerk */}
          <div>
            <LoginBtn />
          </div>
        </SignInButton>
      </Show>

      {/* יוצג רק כשהמשתמש מחובר */}
      <Show when="signed-in">
        <UserButton afterSignOutUrl="/" />
      </Show>

      

 
    </header>
  )
}

export default Header