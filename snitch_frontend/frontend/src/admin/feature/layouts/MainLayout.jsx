import React from 'react'
import { Outlet } from 'react-router'

const MainLayout = () => {
  return (
    <div>
        <h1>sidebar</h1>
        <Outlet/>
    </div>
  )
}

export default MainLayout