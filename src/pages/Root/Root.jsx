import { Outlet } from "react-router"
import Header from "./components/Header"
import Footer from "./components/Footer"

function Root() {
    return(
      <div className="full-screen">
        <Header />
        <main className="min-h-screen flex flex-col flex-grow">
          <Outlet />
        </main>
        <Footer />  
      </div>
    )
}

export default Root;