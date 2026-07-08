import React from 'react'
import NavBar from './Navigation'

 const Header = () => {
  return (
          <div className="Header z-50 bg-white w-full fixed left-0 top-0 flex justify-between border-0  border-solid border-black m-1 mt-0 shadow-xl ">
          <div className="logo-containier w-23 my-3 ml-5">
          <img src="/favicon.png" className="" />
        </div>
        <NavBar/>
        </div>
  )
}
export default Header