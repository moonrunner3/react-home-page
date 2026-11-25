function Navbar() {
    return(
         <nav className="flex items-center justify-between px-8 py-5 bg-white shadow-sm">

      <h2 className="text-3xl font-bold text-slate-900">
        React.
      </h2>

      <ul className="hidden md:flex gap-8 text-gray-600 font-medium">
        <li className="hover:text-blue-600 cursor-pointer">Home</li>
        <a href="#Aboutpage"><li className="hover:text-blue-600 cursor-pointer" >About</li></a>
        <li className="hover:text-blue-600 cursor-pointer">Contact</li>
      </ul>

      <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
        Get Started
      </button>

    </nav>
    );
}

export default Navbar;