import NavLinkProp from "./NavLinkProp";

function Header() {
    return (
      <header className="w-full bg-gradient-to-r from-[#2b1a12] to-[#3a2418] text-white flex">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-6">
        
          {/* Logo */}
          <div className="flex items-center gap-2 mr-20">
            <i className="fa-solid fa-truck-fast text-xl text-amber-400"></i>
            <h1 className="text-xl font-bold tracking-wide">
              ChocoDrive
            </h1>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-6 text-sm font-medium">
            <NavLinkProp to="/">
              <h2 className="hover:text-amber-400 transition-colors duration-200">
                Home
              </h2>
            </NavLinkProp>

            <NavLinkProp to="about">
              <h2 className="hover:text-amber-400 transition-colors duration-200">
                About
              </h2>
            </NavLinkProp>

            <NavLinkProp to="contact">
              <h2 className="hover:text-amber-400 transition-colors duration-200">
                Contact
              </h2>
            </NavLinkProp>

            <NavLinkProp to="products">
              <h2 className="hover:text-amber-400 transition-colors duration-200">
                Products
              </h2>
            </NavLinkProp>

            <NavLinkProp to="login">
              <h2 className="px-4 py-1 rounded-full bg-amber-500 text-black hover:bg-amber-400 transition">
                Login
              </h2>
            </NavLinkProp>

            <NavLinkProp to="cart">
              <i className="fa-solid fa-cart-shopping text-lg hover:text-amber-400 transition-colors duration-200"></i>
            </NavLinkProp>
        </nav>
      </div>
      </header>
    );
}

export default Header;