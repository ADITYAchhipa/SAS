import React from 'react'
import Navbar from './components/Navbar.jsx'
// import Home from './components/Home.jsx'
import { Routes ,Route } from 'react-router-dom'
// import Toaster from 'react-hot-toast'
// import Footer from './components/Footer.jsx'
import Login from './components/Login.jsx'
import { useAppContext } from './context/AppContext.jsx'
// import Otp from './components/Otp.jsx'
// import AllProducts from './pages/AllProducts.jsx'
// import ProductCategory from './pages/ProductCategory.jsx'
// import ProductDetails from './pages/ProductDetails.jsx'
// import Cart from './pages/Cart.jsx'
// import AddAddress from './pages/AddAddress.jsx'
// import MyOrders from './pages/MyOrders.jsx'
// import SellerLogin from './components/seller/SellerLogin.jsx'
// import SellerLayout from './pages/seller/SellerLayout.jsx'
// import AddProduct from './pages/seller/AddProduct.jsx'
// import ProductList from './pages/seller/ProductList.jsx'
// import Orders from './pages/seller/Orders.jsx'
import { Toaster } from 'react-hot-toast' // ✅ CORRECT
// import Home from './components/Home.jsx'
import Card from './components/card.jsx'
import Banner from './components/Banner.jsx'
// import Loading from './components/Loading.jsx'
import Otp from './components/Otp.jsx'
import { Call } from '@stream-io/video-react-sdk'
import CallPage from './components/CallPage.jsx'
import Lobby from "./pages/Lobby";
// import CallPage from "./pages/CallPage";
// import { useNavigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom'
// import HomePage from './components/HomePage.jsx'
// import CallPage from './components/CallPage.jsx';
import ThreeDObject from './pages/ThreeDObject1.jsx'
import CodeEditor from './components/CodeEditor.jsx'
import ContactUs1 from './components/mvpblocks/contact-us-1'
// import AboutUs2 from './components/mvpblocks/about-us-2'
import AboutUs from './components/temp/AboutUs.jsx'
import Page from './components/mvpblocks/sparkles-logo.jsx'
import Footer from './pages/Footer.jsx'
import MeetingSetup from './components/MeetingSetup.jsx'
import { Seprater } from './components/seprater.jsx'
import { useEffect } from 'react'
const App = () => {

  useEffect(() => {
    const handleContextMenu = (e) => e.preventDefault(); // block right click

    const handleKeyDown = (e) => {
      if (
        (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "i")) || // Ctrl+Shift+I
        (e.ctrlKey && e.shiftKey && (e.key === "J" || e.key === "j")) || // Ctrl+Shift+J
        (e.ctrlKey && e.key === "U") || // Ctrl+U
        e.key === "F12"
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);
  const {showUserLogin} = useAppContext();
  // const isSellerPath=useLocation().pathname.includes("seller");
  return (
   <div className="min-h-screen bg-black text-white flex items-center justify-center">
     <div className='flex flex-col justify-center items-center  text-default w-[80%] main-h-screen text-gray-700 bg-black'>
      
      {/* <Otp /> */}
      
      <Navbar/>
      {/* <CallPage /> */}
      {/* <ThreeDObject /> */}
       <Toaster />
      

      <Toaster />
      
        <Routes>
          <Route path="/" element={<div>
            <Banner/>
     
      {showUserLogin?<Login/>:null}
      <div className=" mb-30 flex space-x-8 mt-10">
          <Card />
      </div>
          </div>} />
          <Route path="/call/:meetingCode" element={<CallPage />} />
          <Route path="/register/otp" element={<Otp />} />
          <Route path="/contact" element={ <ContactUs1/>} />
          <Route path="/about" element={ <div><AboutUs/></div>} />
          {/* <Route path="/call/" element={ <CodeEditor/>}/> */}
          {/* <Route path="/about" element={ <Seprater/>}/> */}
          <Route path="/Meeting" element={ <div><MeetingSetup/></div>} />
          
        </Routes>
      
     <Footer/>
    </div>
   </div>
  )
}

export default App
