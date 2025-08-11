import React from 'react'
import { assets } from '../../assets/assets'
import { Outlet } from 'react-router-dom'
import Sidebar from '../../components/admin/Sidebar';
import { useAppContaxt } from '../../contaxt/appContaxt';

const Layout = () => {

    const {axios, setToken, navigate} = useAppContaxt();

    const logout = () => {
        localStorage.removeItem('token')
        axios.defaults.headers.common['Authorization'] = ''
        setToken(null)
        navigate('/');
    }

  return (
    <>
        <div className='flex justify-between items-center px-4 sm:px-12 py-2 h-[70px] border-b border-gray-200'>
            <img src={assets.logo} alt="" className='w-32 sm:w-40 cursor-pointer' onClick={()=> navigate('/')}/>
            <button onClick={logout} className='flex items-center gap-2 rounded-full text-sm cursor-pointer bg-primary text-white px-10 py-2.5'>Logout</button>
        </div>
        <div className='flex h-[100vh]'>
            <Sidebar />
            <Outlet />
        </div>
    </>
  )
}

export default Layout