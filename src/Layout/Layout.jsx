import React from 'react'
import { Link, Outlet } from 'react-router'
import image from "../assets/Logo (21).png"
import image1 from "../assets/Sub Container.svg"
import image2 from "../assets/Icon (1).svg"
import image3 from "../assets/Vector (Stroke).svg"
import image4 from "../assets/Icon (2).svg"

const Layout = () => {
  return (
    <div className='bg-[black]'>
      <nav className='w-[90%] m-auto text-[white] flex items-center justify-between pt-5'>
        <img src={image} alt="" />
        <div className='flex gap-[25px]'>
          <Link to={"/"}>Home</Link>
          <Link to={"/about"}>Services</Link>
          <Link to={"/career"}>Careers</Link>
          <Link to={"/careerdetalis"}>Career Details</Link>
          <Link to={"/contact"}>Contact</Link>
        </div>
        <button className='px-10 py-3 bg-[#0A84FF] rounded-[10px] font-[600] text-[14px]' >Contact Us</button>
      </nav>
      <div >
        <Outlet />
      </div>
      <footer className='w-[90%] m-auto text-[white] pb-10 mt-20'>
        <div className='flex items-center justify-between pt-5'>
          <img src={image} alt="" />
          <div className='flex gap-[25px]'>
            <p>Home</p>
            <p>Services</p>
            <p>Careers</p>
            <p>Career Details</p>
            <p>Contact</p>
          </div>
          <img src={image1} alt="" />
        </div>
        <div className='flex items-center justify-between mt-10'>
          <div className='flex items-center gap-5'>
            <div className='flex items-center gap-3'>
              <img src={image2} alt="" />
              <p>contact@catalystanalytics.io</p>
            </div>
            <div className='flex items-center gap-3'>
              <img src={image3} alt="" />
              <p>+1 (469) 712-4672</p>
            </div>
            <div className='flex items-center gap-3'>
              <img src={image4} alt="" />
              <p>5511 Parkcrest Dr, Suite 103, Austin, TX 78731</p>
            </div>
           
          </div>
           <div className='flex items-center gap-5'>
              <p>Privacy Policy</p>
              <p>Terms of Service</p>
            </div>
        </div>
        <p className='text-center mt-15'>© 2025 Catalyst Analytics. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default Layout
