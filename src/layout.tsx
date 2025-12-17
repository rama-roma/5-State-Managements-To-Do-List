import { Link, Outlet } from 'react-router-dom'
import LinkButton from './components/linkButton'
const Layout = () => {
  return (
    <>
      <header className='max-w-[1300px] m-auto p-4'>
        <nav className='flex items-center justify-center gap-[10px]'>
          <Link to='/home'>
            <LinkButton text="Home" />
          </Link>
          <Link to='/redux'>
            <LinkButton text="Redux" />
          </Link>
          <Link to='/zustand'>
            <LinkButton text="Zustand" />
          </Link>
          <Link to='/jotai'>
            <LinkButton text="Jotai" />
          </Link>
          <Link to='/mobX'>
            <LinkButton text="MobX" />
          </Link>
          <Link to='/context'>
            <LinkButton text="Context" />
          </Link>
        </nav>
      </header>
      <main className='max-w-[1300px] m-auto p-4'>
        <Outlet/>
      </main>
    </>
  )
}

export default Layout