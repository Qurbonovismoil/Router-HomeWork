import React from 'react'

import img from '../assets/robot area (1).png'
import img1 from '../assets/Group 20 (2).png'
import img2 from '../assets/Card.svg'
import img3 from '../assets/Card (1).svg'
import img4 from '../assets/Card (2).svg'
import img5 from '../assets/Card (3).svg'
import img6 from '../assets/Card (4).svg'
import img7 from '../assets/Card (5).svg'
import img8 from '../assets/72355892508 1.svg'
import img9 from '../assets/72355892508 1 (1).svg'
import img10 from '../assets/72355892508 1 (2).svg'
import img11 from '../assets/Container.svg'
import img12 from '../assets/Icon (42).png'
import img13 from '../assets/Container (30).png'
import img14 from '../assets/Icon (43).png'
import img15 from '../assets/Container (31).png'
import img16 from '../assets/Container (32).png'
import img17 from '../assets/Container (33).png'

const Home = () => {
  return (
    <div className="text-white">
      <main>

        <section className="max-w-[1440px] m-auto flex items-center justify-between">
          <div className="flex flex-col gap-10">
            <p className="text-[72px] font-[900] w-[712px]">
              Transforming Data into 
              <span className="py-2 px-5 bg-[#0A84FF] rounded-xl ml-3">
                Decisions
              </span>
            </p>

            <p className="text-[20px] w-[547px]">
              Leverage the power of machine learning and AI to unlock
              insights and drive business growth
            </p>

            <button className="py-3 px-8 bg-[#0A84FF] rounded-xl text-[14px] font-[600] w-fit">
              Book a Meeting
            </button>

            <div className="flex items-center gap-3">
              <img src={img1} alt="" />
              <p>Over 100+ clients have worked with us</p>
            </div>
          </div>

          <img className="w-[700px]" src={img} alt="" />
        </section>

        <section className="max-w-[1440px] m-auto mt-10">
          <hr className="border-[#0A84FF]" />

          <div className="flex justify-between py-6">
            <img src={img2} alt="" />
            <img src={img3} alt="" />
            <img src={img4} alt="" />
            <img src={img5} alt="" />
            <img src={img6} alt="" />
            <img src={img7} alt="" />
          </div>

          <hr className="border-[#0A84FF]" />
        </section>

        <section className="max-w-[1440px] m-auto mt-20">
          <p className="text-[36px] w-[700px] font-[600] m-auto text-center">
            Our Ultimate Set of Services for Your Ideas Implementation
          </p>

          <div className="flex justify-between mt-20 gap-10">
            
            <div className="w-[377px] bg-[#141414] h-[460px] flex flex-col items-center justify-center rounded-2xl">
              <img src={img8} alt="" />
              <p className="text-[24px] font-[600] mt-5">Predictive Analytics</p>
              <p className="text-[16px] w-[275px] text-center mt-5">
                Forecast trends and make data-driven decisions with our advanced ML models.
              </p>
            </div>

            <div className="w-[377px] bg-[#141414] h-[460px] flex flex-col items-center justify-center rounded-2xl">
              <img src={img9} alt="" />
              <p className="text-[24px] font-[600] mt-5">AI Consulting</p>
              <p className="text-[16px] w-[275px] text-center mt-5">
                Expert guidance on implementing AI solutions for your business needs.
              </p>
            </div>

            <div className="w-[377px] bg-[#141414] h-[460px] flex flex-col items-center justify-center rounded-2xl">
              <img src={img10} alt="" />
              <p className="text-[24px] font-[600] mt-5">Data Engineering</p>
              <p className="text-[16px] w-[275px] text-center mt-5">
                Build robust data pipelines and infrastructure for ML operations.
              </p>
            </div>

          </div>
        </section>

        <section className="max-w-[1440px] m-auto mt-20">
          <p className="text-[36px] font-[600] text-center">
            Frequently Asked Questions
          </p>

          <div className="flex flex-col items-center gap-6 mt-20">

            <div className="w-[789px] bg-[#1E1E1E] py-10 rounded-[32px] p-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-10">
                  <img src={img11} alt="" />
                  <p className="text-[22px] font-[500] text-[#0A84FF]">
                    What services does Catalyst Analytics provide?
                  </p>
                </div>
                <img src={img12} alt="" />
              </div>

              <p className="pl-[120px] text-[18px] text-[#E6E6E6] mt-5">
                Catalyst Analytics offers a range of services including design,
                engineering, and project management. We specialize in user experience,
                web development, mobile app development, and more.
              </p>
            </div>

            <div className="w-[789px] bg-[#1E1E1E] py-7 rounded-[32px] p-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-10">
                  <img src={img13} alt="" />
                  <p className="text-[22px] font-[500]">
                    Lorem Ipsum is simply dummy text of the printing
                  </p>
                </div>
                <img src={img14} alt="" />
              </div>
            </div>

            <div className="w-[789px] bg-[#1E1E1E] py-7 rounded-[32px] p-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-10">
                  <img src={img15} alt="" />
                  <p className="text-[22px] font-[500]">
                    Lorem Ipsum is simply dummy text of the printing
                  </p>
                </div>
                <img src={img14} alt="" />
              </div>
            </div>

            <div className="w-[789px] bg-[#1E1E1E] py-7 rounded-[32px] p-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-10">
                  <img src={img16} alt="" />
                  <p className="text-[22px] font-[500]">
                    Lorem Ipsum is simply dummy text of the printing
                  </p>
                </div>
                <img src={img14} alt="" />
              </div>
            </div>

            <div className="w-[789px] bg-[#1E1E1E] py-7 rounded-[32px] p-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-10">
                  <img src={img17} alt="" />
                  <p className="text-[22px] font-[500]">
                    Lorem Ipsum is simply dummy text of the printing
                  </p>
                </div>
                <img src={img14} alt="" />
              </div>
            </div>

          </div>
        </section>

      </main>
    </div>
  )
}

export default Home