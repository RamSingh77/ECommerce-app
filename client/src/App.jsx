import { Routes, Route } from 'react-router-dom'
import AuthLayout from "./components/auth/layout"
import AuthLogin from './pages/auth/login'
import AuthRegister from './pages/auth/register'
import AdminLayout from './components/admin-view/layout'
import AdminDashboard from './pages/admin-view/dashboard'
import AdminProducts from './pages/admin-view/product'
import AdminOrders from './pages/admin-view/orders'
import AdminFeatures from './pages/admin-view/features'
import ShoopingLayout from './pages/shopping-view/layout'
import NotFound from './pages/not-found'
import ShoppingHome from './pages/shopping-view/home'
import ShoppingListing from './pages/shopping-view/listing'
import ShoppingCheckout from './pages/shopping-view/checkout'
import ShoppingAccount from './pages/shopping-view/account'
import CheckAuth from './components/common/check-auth'


function App() {

  // dummy data

  const isAuthenticated = false;
   const user = null;
  return (
      <div className="flex flex-col min-h-screen bg-gray-100 overflow-hidden">
          {/* common component*/}
          <Routes>
             <Route path='/auth' element={
               <CheckAuth isAuthenticated={isAuthenticated} user={user}>
                 <AuthLayout/>
               </CheckAuth>
             }>
              <Route path='login' element={<AuthLogin/>}/>
              <Route path='register' element={<AuthRegister/>}/>
             </Route>

             <Route path='/admin' element={<AdminLayout/>}>
              <Route path='dashboard' element={<AdminDashboard/>}/>
              <Route path='orders' element={<AdminOrders/>}/>
              <Route path='products' element={<AdminProducts/>}/>
               <Route path='features' element={<AdminFeatures/>}/>
             </Route>

             <Route path='/shop' element={<ShoopingLayout/>}>
             <Route path='home' element={<ShoppingHome/>}/>
             <Route path='checkout' element={<ShoppingCheckout/>}/>
             <Route path='listing' element={<ShoppingListing/>}/>
             <Route path='account' element={<ShoppingAccount/>}/> 
             <Route/>
             <Route path= '*' element={<NotFound/>}/>

             </Route>
          </Routes>
      </div>
  )
}

export default App
