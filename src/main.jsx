import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

const Home = () => {
  return (
    <>
      <h1>Home Page</h1>
    </>
  )
}

const Profile = () => {
  return (
    <>
      <h1>hey My profile</h1>
    </>
  )
}

const Setting = () => {
  return (
    <>
      <h1>hey setting</h1>
    </>
  )
}

const Sayuser = () => {

  const params = useParams()

  return (
    <>
      <h1>My Name is {params.userId}</h1>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/app' element={<App />} />
        <Route path='/user/:userId' element={<Sayuser />} />

        <Route path='app'>
          <Route path='profile' element={<Profile />} />
          <Route path='setting' element={<Setting />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
