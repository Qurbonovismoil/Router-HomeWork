import React from 'react';
import img from '../assets/calogo1 2 (3).png'
import image2 from "../assets/Icon (1).svg"
import image3 from "../assets/Vector (Stroke).svg"
import image4 from "../assets/Icon (2).svg"
import image5 from "../assets/mynaui_send-solid (1).png"
const Contact = () => {
  return (
    <div className=" text-white font-sans">
      <main>
       
        <section className="max-w-[1400px] rounded-[60px] mt-15 m-auto bgimage py-10 flex justify-between items-center p-10">
          <div className="flex flex-col gap-10">
            <p className="text-[40px] font-[600] text-start">
              Contact Us 
            </p>
            <p className="text-[16px] font-[400] w-[600px] text-start leading-relaxed">
              Get in touch with our team to discuss how we can help transform your business.
              We’re here to help.
            </p>
            <button className="py-3 px-8 bg-[#0A84FF] rounded-xl text-white text-[14px] font-[600] w-fit">
              Get In Touch Now
            </button>
          </div>
         
          <div className="w-[300px] h-[300px] flex items-center justify-center">
            <img src={img}  />
          </div>
        </section>

       
        <section className="flex justify-between mt-25 max-w-[1300px] m-auto p-5 gap-10">
          
         
          <div className="w-[804px] py-20 p-10 rounded-2xl bg-[#1A1A1A]">
            <p className="text-[30px] font-[500]">Send Us a Message</p>
            <form className="flex flex-col gap-5 mt-10">
              <div className="flex justify-between items-center gap-5">
                <input type="text" placeholder="First Name"
                  className="bg-[#202020] w-[370px] h-[50px] px-5 rounded-[5px] border border-gray-800 focus:outline-none focus:border-[#0A84FF]" />
                <input type="text" placeholder="Last Name"
                  className="bg-[#202020] w-[370px] h-[50px] px-5 rounded-[5px] border border-gray-800 focus:outline-none focus:border-[#0A84FF]" />
              </div>
              <input type="email" placeholder="Email" className="bg-[#202020] w-full h-[50px] px-5 rounded-[5px] border border-gray-800 focus:outline-none focus:border-[#0A84FF]" />
              <input type="text" placeholder="Company" className="bg-[#202020] w-full h-[50px] px-5 rounded-[5px] border border-gray-800 focus:outline-none focus:border-[#0A84FF]" />
              <input type="number" placeholder="Phone Number"
                className="bg-[#202020] w-full h-[50px] px-5 rounded-[5px] border border-gray-800 focus:outline-none focus:border-[#0A84FF]" />
              <textarea placeholder="Message" className="bg-[#202020] w-full h-[150px] p-5 rounded-[5px] border border-gray-800 focus:outline-none focus:border-[#0A84FF] resize-none"></textarea>
              <button type="submit"
                className="py-4 flex items-center gap-3 justify-center bg-[#0A84FF] w-full rounded-xl text-white text-[16px] font-[600] mt-5">
                Send 
               
                <img src={image5} alt="" />
              </button>
            </form>
          </div>

          
          <div className="flex flex-col gap-5">
            
           
            <div className="w-[509px] py-5 rounded-2xl bg-[#141414] p-10">
              <p className="text-[30px] font-[500]">Contact Information</p>
              <div className="flex flex-col gap-8 mt-7">
                
                
                <div className="flex items-start gap-5">
                  <div className="w-6 h-6 flex items-center justify-center mt-1">
                    <img src={image2} alt="" />
                  </div>
                  <div>
                    <p className="text-[16px] font-[600]">Email</p>
                    <p className="text-[14px] font-[400] text-[#B3B3B2]">contact@catalystanalytics.io</p>
                  </div>
                </div>

              
                <div className="flex items-start gap-5">
                  <div className="w-6 h-6 flex items-center justify-center mt-1">
                    <img src={image3} alt="" />
                  </div>
                  <div>
                    <p className="text-[16px] font-[600]">Phone</p>
                    <p className="text-[14px] font-[400] text-[#B3B3B2]">(469) 712-4672</p>
                  </div>
                </div>

                
                <div className="flex items-start gap-5">
                  <div className="w-6 h-6 flex items-center justify-center mt-1">
                    <img src={image4} alt="" />
                  </div>
                  <div>
                    <p className="text-[16px] font-[600]">Office</p>
                    <p className="text-[14px] font-[400] text-[#B3B3B2] mt-1">5511 Parkcrest Dr, Suite 103</p>
                    <p className="text-[14px] font-[400] text-[#B3B3B2]">Austin, TX 78731</p>
                    <p className="text-[14px] font-[400] text-[#B3B3B2]">United States</p>
                  </div>
                </div>

              </div>
            </div>

          
            <div className="w-[509px] py-5 rounded-2xl bg-[#141414] p-10 flex flex-col gap-5">
              <p className="text-[30px] font-[500]">Contact Information</p>
              <p className="text-[14px] font-[400] text-[#B3B3B2] leading-relaxed">
                Want to discuss your project in detail? Schedule a free 30-minute consultation with our team of experts. We'll help you understand how our solutions can benefit your business.
              </p>
              <button className="py-3 flex items-center justify-center bg-[#0A84FF] w-full rounded-xl text-white text-[14px] font-[600] mt-5">
                Book a Meeting
              </button>
            </div>

          </div>
        </section>
      </main>
    </div>
  );
};

export default Contact;