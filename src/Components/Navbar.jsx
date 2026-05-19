function Navbar() {
  return (
    <nav className="bg-green-900 text-white px-4 py-4 ">
      
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold text-red-500 ">
          MyLogo
        </h1>

        {/* Menu */}
        <ul className="hidden md:flex gap-24 font-medium">
          <li>
            <a href="#" className="hover:text-orange-400 text-amber-300 duration-300 font-bold text-xl">
              Home
            </a>
          </li>

          <li>
            <a href="#" className="hover:text-blue-400 text-green-300 duration-300 font-bold text-xl">
              About
            </a>
          </li>

          <li>
            <a href="#" className="hover:text-blue-400  text-blue-500 duration-300 font-bold text-xl">
              Services
            </a>
          </li>

          <li>
            <a href="#" className="hover:text-blue-400 text-blue-500 duration-300 font-bold text-xl">
              Contact
            </a>
          </li>
        </ul>

        {/* Button */}
        <button className="hidden md:block bg-blue-500 px-5 py-2 rounded-lg hover:bg-blue-600 duration-300">
          Login
        </button>

        {/* Mobile Menu Icon */}
        <div className="md:hidden text-3xl cursor-pointer">
          ☰
        </div>

      </div>
    </nav>
  )
}

export default Navbar