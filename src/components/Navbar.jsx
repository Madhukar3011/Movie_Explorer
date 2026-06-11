import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm">
  <div className="flex-1">
    <Link className="btn btn-ghost text-xl" to='/'><h2>UNS <i>films</i></h2></Link>
    <Link className="btn btn-ghost text-xl" to='/'>Home</Link>
  </div>
  <div className="flex gap-10">
    
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src="https://i.pinimg.com/originals/f7/00/20/f70020d7c3aa8f928d812e24caa1c8bb.jpg" />
        </div>
      </div>
    </div>
  </div>
</div>
  )
}

export default Navbar