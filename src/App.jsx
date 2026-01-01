import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom';

import Root from './pages/Root/Root'
import HomePage from "./pages/Home/HomePage"
import Products from "./pages/Products/Products"
import Catalog from "./pages/Products/Catalog"
import ProductDetail from "./pages/Products/ProductDetail"
import AccountDashboard from "./pages/Account/AccountDashboard"
import Orders from "./pages/Account/Orders"
import OrderDetail from "./pages/Account/OrderDetail"
import Profile from "./pages/Account/Profile"
import Cart from "./pages/Account/Cart"
import CheckOutLayout from "./pages/Checkout/CheckOutLayout"
import BillingInfo from "./pages/Checkout/BillingInfo"
import Shipping from "./pages/Checkout/Shipping"
import Payment from "./pages/Checkout/Payment"
import OrderConfirmation from "./pages/Checkout/OrderConfirmation"
import About from "./pages/Content/About"
import Contact from "./pages/Content/Contact"
import Search from "./pages/Utility/Search"
import Reviews from "./pages/Utility/Reviews"
import Faq from "./pages/Utility/Faq"
import Login from "./pages/Utility/Login"
import Register from "./pages/Utility/Register"
import PasswordReset from "./pages/Utility/PasswordReset"


const router = createBrowserRouter(createRoutesFromElements(
  <Route path="/" element={ <Root/> }>
    <Route index element={ <HomePage />} />
    <Route path="products" element={ <Products /> }>
      <Route index element={<Catalog />} />
      <Route path=":category" element={<Catalog category />} />
      <Route path=":id" element={ <ProductDetail /> }/>
    </Route>
    <Route path="account" element={ <AccountDashboard />}>
      <Route path="orders" element={ <Orders />} />
      <Route path="orders/:orderId" element={<OrderDetail />} />
      <Route path="profile" element={ <Profile />}/>
    </Route>
    <Route path="cart" element={ <Cart /> } />
    <Route path="checkout" element={<CheckOutLayout />}>
      <Route index element={<BillingInfo />} />
      <Route path="shipping" element={<Shipping />} />
      <Route path="payment" element={<Payment />} />
      <Route path="order-confirmation/:orderId" element={<OrderConfirmation />} />
    </Route>
    <Route path="about" element={<About />}/>
    <Route path="contact" element={<Contact />} />
    <Route path="search/*" element={<Search />} />
    <Route path="reviews" element={<Reviews />} />
    <Route path="faq" element={<Faq />} /> 
    <Route path="login" element={<Login />} />
    <Route path="register" element={<Register />} />
    <Route path="forgot-password" element={<PasswordReset />} />
  </Route> 
  ))

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
