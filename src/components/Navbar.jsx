import assets from "../assets/assets";

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto h-16 flex items-center justify-between px-6">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={assets.logo} alt="logo" className="h-6" />
          <h1 className="text-lg font-semibold">agency.ai</h1>
        </div>

        {/* Links */}
        <ul className="hidden md:flex gap-8 text-gray-600 text-sm">
          <li className="hover:text-black cursor-pointer">Home</li>
          <li className="hover:text-black cursor-pointer">Services</li>
          <li className="hover:text-black cursor-pointer">Our work</li>
          <li className="hover:text-black cursor-pointer">Testimonial</li>
        </ul>

        {/* Button */}
        <button className="hidden md:block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-full text-sm">
          Connect →
        </button>

      </div>
    </nav>
  );
};

export default Navbar;



