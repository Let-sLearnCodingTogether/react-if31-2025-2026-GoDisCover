import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./assets/css/styles.css"
import UserProfile from './components/basic/UserProfile'
import Logo from './components/basic/logo/Logo'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='bg-red-500'>
      <div>
        Welcome
      </div>
      <div>
        <UserProfile/>
        <UserProfile username='Jessen' email='Jessen@gmail.com' avatar='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgiZmXefCnwtjzRsiczuASxKpWm1cd2mkJ5g&s' />
        <Logo/>
      </div>
    </div>
  </StrictMode>,
)
