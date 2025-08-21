import {NavLink} from "react-router-dom"

function Navbar() {
  return (
      <div className="h-20 w-full bg-green-900 flex items-center justify-between px-20 text-lg">
  <NavLink to="/" className="text-2xl font-bold text-white">Movie Search</NavLink>
        <div className="text-white flex justify-evenly gap-6">
          <NavLink to="/" className={({ isActive }) => 
            isActive ? "font-bold text-orange-500" : ""
          } >Home</NavLink>
          <NavLink to="/watchlist" className={({ isActive }) => 
            isActive ? "font-bold text-orange-500" : ""
          }>Watchlist</NavLink>
          <NavLink to="/contact" className={({ isActive }) => 
            isActive ? "font-bold text-orange-500" : ""
          }>Contact</NavLink>
          <NavLink to="/about" className={({ isActive }) => 
            isActive ? "font-bold text-orange-500" : ""
          }>About</NavLink>
        </div>
      </div>

  )
}

export default Navbar
