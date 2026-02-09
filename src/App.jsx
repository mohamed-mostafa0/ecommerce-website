import React from 'react'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './components/Home/Home'
import Login from "./components/signinAndSignupForm/signInAndSignupForm";
import ProductDetails from './components/ProductDetails/ProductDetails'
import AuthContext from './context/AuthContext'
import {QueryClientProvider , QueryClient} from '@tanstack/react-query'
import GetAllProducts from './components/getAllProducts/GetAllProducts'
import NotFound from "./components/NotFound/NotFound";
import OurProducts from './components/OurProducts/OurProducts';
import CartContext from './context/CartContext';
import Cart from './components/Cart/Cart';
import { Toaster } from "react-hot-toast";
import Wishlist from './components/Wishlist/Wishlist';
import WishlistContext from './context/WishlistContext';
import Authorization from './components/Authorization/Authorization';



const router = createBrowserRouter([

  {path:"",element:<Layout/>,children:[
    {path:"",element:<Home/>},
    {path:"/signup",element:<Login/>},
    {path:"/signin", element:<Login/>},
    {path:"/productDetails/:id",element:<ProductDetails/> },
    {path:"/allProducts",element:<GetAllProducts/>},
    {path:'/cart', element:<Authorization><Cart/></Authorization> },
    {path:'/wishlist', element:<Authorization><Wishlist/></Authorization> },
    {path:"*",element:<NotFound/>}
  ]}
])

const client = new QueryClient()

export default function App() {

  return<>


<QueryClientProvider client={client}>

  <AuthContext>

  <CartContext>

    <WishlistContext>

  <RouterProvider router={router}/>

  <Toaster/>

  </WishlistContext>

  </CartContext>
  
  </AuthContext>
  
</QueryClientProvider>
  </>

}
