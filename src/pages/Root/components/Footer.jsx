function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-[#2b1a12] to-[#3a2418] text-white flex">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-6">
        {/* Logo */}
        <div className="flex items-center gap-2 mr-20">
          <i className="fa-solid fa-truck-fast text-xl text-amber-400"></i>
          <h1 className="text-xl font-bold tracking-wide">
            ChocoDrive
          </h1>
        </div>
        <span className="mx-6">Fictional ecommerce web app - portfolio project</span>
        <h2 className="mx-6">Author: Ivan Marianek</h2>
      </div>
    </footer>
  );
}

export default Footer;