import React, { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Layout from './pages/Layout'
import Dashb from './pages/Dashb'
import ResumeBuilder from './pages/ResumeBuilder'
import Preview from './pages/Preview'
import Login from './pages/Login'
import { useDispatch } from 'react-redux'
import api from './configs/api'
import { login, setLoading } from './app/features/authSlice'

import {Toaster} from 'react-hot-toast'

const App = () => {

  const dispatch = useDispatch();
  const getUserData = async() => {
    const token = localStorage.getItem('token');
    
    
    try {
      if(token) {
        const {data} = await api.get('/api/users/data', {headers: {Authorization: token}})
        if(data.user) {
          dispatch(login({token, user: data.user}))
        }
        dispatch(setLoading(false))
      } else {
        dispatch(setLoading(false))
      }
    } catch(error) {
      dispatch(setLoading(false));
      console.log(error.message);
    }
  }


  useEffect(() => {
    getUserData();
  }, []) //!ensures this logic runs once on component mount (typically for session rehydration).

  return (
    <>
    <Toaster />
      <Routes>
        <Route path='/' element={<Home />} />
        
        <Route path='app' element={<Layout/>}>
          <Route index element={<Dashb />}/>
          <Route path='builder/:resumeId' element={<ResumeBuilder />} />
        </Route>

        <Route path='view/:resumeId' element={<Preview />} />
        
      </Routes>
    </>
  )
}

export default App