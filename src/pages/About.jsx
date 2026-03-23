import React from 'react'
import img from '../assets/Screenshot_85 (1).png'
import img1 from '../assets/72355892508 1 (18).png'
import img2 from '../assets/72355892508 1 (19).png'
import img3 from '../assets/72355892508 1 (20).png'
import img4 from '../assets/72355892508 1 (21).png'
import img7 from '../assets/radix-icons_dot-filled.png'

const Careers = () => {
  return (
    <div className='text-[white]'>
      <main>
        <section
          className="max-w-350 rounded-[60px] mt-15 m-auto bgimage py-10 flex justify-between items-center p-10">
          <div className="flex flex-col gap-10">
            <p
              className="text-[40px] font-[600] w-full">
              Build the Future <span className="text-[#0A84FF]">with Us</span></p>
            <p
              className="text-[16px] font-[400] w-[629px]">
              We’re a team of builders, thinkers, and explorers using AI, machine learning, and blockchain to
              solve meaningful problems. Join our team and help us build the next generation of digital solutions.
            </p>
          </div>
          <div>
            <img src={img} alt="" />
          </div>
        </section>

        <section className="max-w-350 m-auto mt-30 p-5">
          <p className="text-[36px] font-[600] text-center">Open Positions</p>
          <p className="text-[16px] font-[400] w-[667px] m-auto text-center mt-5">
            Explore our open roles and find your perfect match in our innovative team.
          </p>

          <div className="flex justify-between flex-wrap gap-20 mt-20">
            <div className="w-[586px] p-5 py-10 bg-[#141414] rounded-4xl">
              <div className="flex flex-col items-center gap-10">
                <div>
                  <img src={img1} alt="" />
                </div>
                <p className="text-[24px] font-[600] w-full text-center">Web Designer</p>
                <p className="w-[500px] text-[16px] font-[400] text-center">
                  Proficiency in Adobe Creative Suite, strong understanding of UI/UX design principles, responsive design expertise.
                </p>
                <div className="flex gap-5">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <img src={img7} alt="" />
                      <p className="text-[14px] font-[400]">UI/UX Design</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <img src={img7} alt="" />
                      <p className="text-[14px] font-[400]">Figma / Adobe</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <img src={img7} alt="" />
                      <p className="text-[14px] font-[400]">Visual Design</p>
                    </div>
                  </div>
                </div>
                <button className="border-2 border-[#459CF3] py-3 px-10 rounded-[50px] flex items-center gap-5">
                  <span className="bg-[#459CF3] rounded-[100px] py-3 px-5">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                    </svg>
                  </span>
                  Apply Now
                </button>
              </div>
            </div>

            <div className="w-[586px] p-5 py-10 bg-[#141414] rounded-4xl">
              <div className="flex flex-col items-center gap-10">
                <div>
                  <img src={img2} alt="" />
                </div>
                <p className="text-[24px] font-[600] w-full text-center">Mobile Developer</p>
                <p className="w-[500px] text-[16px] font-[400] text-center">
                  Proficiency in iOS or Android development (Swift, Kotlin), knowledge of mobile app design patterns.
                </p>
                <div className="flex gap-5">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <img src={img7} alt="" />
                      <p className="text-[14px] font-[400]">iOS / Android</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <img src={img7} alt="" />
                      <p className="text-[14px] font-[400]">Mobile Architecture</p>
                    </div>
                  </div>
                </div>
                <button className="border-2 border-[#459CF3] py-3 px-10 rounded-[50px] flex items-center gap-5">
                  Apply Now
                  <span className="bg-[#459CF3] rounded-[100px] py-3 px-5">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>

            <div className="w-[586px] p-5 py-10 bg-[#141414] rounded-4xl">
              <div className="flex flex-col items-center gap-10">
                <div>
                  <img src={img3} alt="" />
                </div>
                <p className="text-[24px] font-[600] w-full text-center">Marketing Specialist</p>
                <p className="w-[500px] text-[16px] font-[400] text-center">
                  Proficiency in SEO, SEM, and social media marketing, experience with analytics tools (Google Analytics).
                </p>
                <div className="flex gap-5">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <img src={img7} alt="" />
                      <p className="text-[14px] font-[400]">SEO / SEM</p>
                    </div>
                  </div>
                </div>
                <button className="border-2 border-[#459CF3] py-3 px-10 rounded-[50px] flex items-center gap-5">
                  <span className="bg-[#459CF3] rounded-[100px] py-3 px-5">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                    </svg>
                  </span>
                  Apply Now
                </button>
              </div>
            </div>

            <div className="w-[586px] p-5 py-10 bg-[#141414] rounded-4xl">
              <div className="flex flex-col items-center gap-10">
                <div>
                  <img src={img4} alt="" />
                </div>
                <p className="text-[24px] font-[600] w-full text-center">Project Manager</p>
                <p className="w-[500px] text-[16px] font-[400] text-center">
                  Strong organizational and communication skills, ability to manage timelines, Agile methodologies.
                </p>
                <div className="flex gap-5">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <img src={img7} alt="" />
                      <p className="text-[14px] font-[400]">Agile / Scrum</p>
                    </div>
                  </div>
                </div>
                <button className="border-2 border-[#459CF3] py-3 px-10 rounded-[50px] flex items-center gap-5">
                  Apply Now
                  <span className="bg-[#459CF3] rounded-[100px] py-3 px-5">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Careers