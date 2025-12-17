import { BrowserRouter, Route, Routes } from 'react-router'

import Home from './pages/home'
import Redux from './pages/redux'
import Zustand from './pages/zustand'
import Jotai from './pages/jotai'
import MobX from './pages/mobX'
import Context from './pages/context'
import Layout from './layout'
import AsyncRedux from './pages/redux/asyncRedux'
import InfoSyncRedux from './pages/redux/infoSyncRedux'
import InfoAsyncRedux from './pages/redux/infoAsyncRedux'
import AsyncZustand from './pages/zustand/asyncZustand'
import InfoSyncZustand from './pages/zustand/infoSyncZustand'
import InfoAsyncZustand from './pages/zustand/infoAsyncZustand'
import AsyncJotai from './pages/jotai/asyncJotai'
import InfoSyncJotai from './pages/jotai/infoSyncJotai'
import InfoAsyncJotai from './pages/jotai/infoAsyncJotai'
import AsyncMobX from './pages/mobX/asyncMobX'
import InfoSyncMobX from './pages/mobX/infoSyncMobX'
import InfoAsyncMobX from './pages/mobX/infoAsyncMobX'
import InfoSyncContext from './pages/context/infoSyncContext'

const App = () => {
  return (
    <>
     <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route index element={<Home/>} />
          <Route path='/home' element={<Home/>} />
          <Route path='/redux' element={<Redux/>} />
          <Route path='/zustand' element={<Zustand/>}/>
          <Route path='/jotai' element={<Jotai/>} />
          <Route path='/mobX' element={<MobX/>} />
          <Route path='/context' element={<Context/>} />

          <Route path='/asyncRedux' element={<AsyncRedux/>}/>
          <Route path='/infoSyncRedux/:id' element={<InfoSyncRedux/>} />
          <Route path='/infoAsyncRedux/:id' element={<InfoAsyncRedux/>} />

          <Route path='/asyncZustand' element={<AsyncZustand/>} />
          <Route path='/infoSyncZustand/:id' element={<InfoSyncZustand/>} />
          <Route path='/infoAsyncZustand/:id' element={<InfoAsyncZustand/>} />

          <Route path='/asyncJotai' element={<AsyncJotai/>} />
          <Route path='/infoSyncJotai/:id'  element={<InfoSyncJotai/>} />
          <Route path='/infoAsyncJotai/:id' element={<InfoAsyncJotai/>} />

          <Route path='/asyncMobX' element={<AsyncMobX/>} />
          <Route path='/infoSyncMobX/:id' element={<InfoSyncMobX/>} />
          <Route path='/infoAsyncMobX/:id' element={<InfoAsyncMobX/>} />

          <Route path='/infoSyncContext/:id' element={<InfoSyncContext/>} />
        </Route>  
      </Routes> 
     </BrowserRouter>
    </>
  )
}

export default App