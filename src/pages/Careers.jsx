import React from 'react'
import img from '../assets/calogo1 2 (2).png'
import img1 from '../assets/Icon Container (4).png'
import img2 from '../assets/Icon Container (6).png'
import img3 from '../assets/Icon Container (7).png'
import img4 from '../assets/Icon Container (8).png'
const Careers = () => {
  return (
    <>
      <div className='className=me text-[white]'>
        <main>
          <section
            className="w-[1400px] rounded-[60px] mt-15 m-auto bgimage py-10 flex justify-between items-center p-10">
            <div className="flex flex-col gap-10">
              <p className="text-[40px] font-[600] w-full text-start">Build the Future with Us</p>
              <p className="text-[16px] font-[400] w-[629px] text-start">
                We’re a team of builders, thinkers, and explorers using AI, machine learning, and blockchain to
                solve meaningful problems.
              </p>
              <a target="_blank" href="./indexpage3.html">
                <button className="py-3 px-8 bg-[#0A84FF] rounded-xl text-[white] text-[14px] font-[600] w-fit block">
                  Explore Open Positions
                </button>
              </a>
            </div>
            <div>
              <img src={img} alt="" />
            </div>
          </section>

          <section className="bg-[#0B0B0B] py-10 mt-20">
            <div className="w-[1400px] m-auto flex justify-between items-center gap-5">
              <select className="w-[220px] h-[56px] bg-[#191919] p-5 rounded-[60px] text-white outline-none">
                <option value="">Departments</option>
              </select>
              <select className="w-[220px] h-[56px] bg-[#191919] p-5 rounded-[60px] text-white outline-none">
                <option value="">Experience</option>
              </select>
              <select className="w-[220px] h-[56px] bg-[#191919] p-5 rounded-[60px] text-white outline-none">
                <option value="">Job Type</option>
              </select>
              <select className="w-[220px] h-[56px] bg-[#191919] p-5 rounded-[60px] text-white outline-none">
                <option value="">Workplace Type</option>
              </select>
              <div className="flex items-center w-[320px] h-[56px] bg-[#191919] rounded-[50px] p-5 justify-between">
                <input type="text" className="bg-transparent border-none outline-none text-white" placeholder="Search by keywords..." />
                <div className="w-[36px] h-[36px] bg-[#459CF3] rounded-[50%] p-1 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-white">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                  </svg>
                </div>
              </div>
            </div>
          </section>

          <section className="w-[1400px] m-auto mt-25">
            <p className="text-[36px] font-[600] text-center mb-20">Open Positions</p>
            <div className="flex flex-wrap gap-[30px]">
              

              <div className="w-[680px] h-[600px] bg-[#1A1A1A] rounded-2xl p-10">
                <div className="flex flex-col gap-10">
                  <div className="flex items-center gap-5">
                    <img src={img1} alt="" />
                    <p className="text-[30px] font-[500]">Web Designer</p>
                  </div>
                  <div className="flex flex-col gap-5">
                    <div className="bg-[#1F1F1F] px-5 w-fit py-3 rounded-[50px] flex items-center gap-2">
                      <span className="text-[18px] font-[400] text-[#B3B3B2]">Salary</span>
                      <img src="./Vector (42).png" alt="" />
                      <span className="text-[18px] font-[500] text-[#E6E6E6]">$45,000 - $60,000 per year</span>
                    </div>
                    <div className="flex gap-5">
                      <div className="bg-[#1F1F1F] px-5 w-fit py-3 rounded-[50px] flex items-center gap-2">
                        <span className="text-[18px] font-[400] text-[#B3B3B2]">Experience</span>
                        <img src="./Vector (42).png" alt="" />
                        <span className="text-[18px] font-[500] text-[#E6E6E6]">1+ year</span>
                      </div>
                      <div className="bg-[#1F1F1F] px-5 w-fit py-3 rounded-[50px] flex items-center gap-2">
                        <span className="text-[18px] font-[400] text-[#B3B3B2]">Deadline</span>
                        <img src="./Vector (42).png" alt="" />
                        <span className="text-[18px] font-[500] text-[#E6E6E6]">30/09/2025</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[#F9EFEC] text-[24px] font-[500]">Skills</p>
                  <p className="text-[18px] font-[400] text-[#B3B3B2]">Proficiency in Adobe Creative Suite (Photoshop, Illustrator, etc.), strong understanding of UI/UX design principles.</p>
                  <button className="py-3 px-8 bg-[#0A84FF] rounded-xl text-[white] text-[14px] font-[600] w-fit mt-auto">Apply Now</button>
                </div>
              </div>


              <div className="w-[680px] h-[600px] bg-[#1A1A1A] rounded-2xl p-10">
                <div className="flex flex-col gap-10">
                  <div className="flex items-center gap-5">
                    <img src={img2} alt="" />
                    <p className="text-[30px] font-[500]">Mobile App Developer</p>
                  </div>
                  <div className="flex flex-col gap-5">
                    <div className="bg-[#1F1F1F] px-5 w-fit py-3 rounded-[50px] flex items-center gap-2">
                      <span className="text-[18px] font-[400] text-[#B3B3B2]">Salary</span>
                      <img src="./Vector (42).png" alt="" />
                      <span className="text-[18px] font-[500] text-[#E6E6E6]">$55,000 - $75,000 per year</span>
                    </div>
                    <div className="flex gap-5">
                      <div className="bg-[#1F1F1F] px-5 w-fit py-3 rounded-[50px] flex items-center gap-2">
                        <span className="text-[18px] font-[400] text-[#B3B3B2]">Experience</span>
                        <img src="./Vector (42).png" alt="" />
                        <span className="text-[18px] font-[500] text-[#E6E6E6]">2+ years</span>
                      </div>
                      <div className="bg-[#1F1F1F] px-5 w-fit py-3 rounded-[50px] flex items-center gap-2">
                        <span className="text-[18px] font-[400] text-[#B3B3B2]">Deadline</span>
                        <img src="./Vector (42).png" alt="" />
                        <span className="text-[18px] font-[500] text-[#E6E6E6]">15/10/2025</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[#F9EFEC] text-[24px] font-[500]">Skills</p>
                  <p className="text-[18px] font-[400] text-[#B3B3B2]">Proficiency in iOS or Android development (Swift, Kotlin), knowledge of mobile app design patterns, mobile testing.</p>
                  <button className="py-3 px-8 bg-[#0A84FF] rounded-xl text-[white] text-[14px] font-[600] w-fit mt-auto">Apply Now</button>
                </div>
              </div>


              <div className="w-[680px] h-[600px] bg-[#1A1A1A] rounded-2xl p-10">
                <div className="flex flex-col gap-10">
                  <div className="flex items-center gap-5">
                    <img src={img3} alt="" />
                    <p className="text-[30px] font-[500]">Digital Marketing Specialist</p>
                  </div>
                  <div className="flex flex-col gap-5">
                    <div className="bg-[#1F1F1F] px-5 w-fit py-3 rounded-[50px] flex items-center gap-2">
                      <span className="text-[18px] font-[400] text-[#B3B3B2]">Salary</span>
                      <img src="./Vector (42).png" alt="" />
                      <span className="text-[18px] font-[500] text-[#E6E6E6]">$50,000 - $65,000 per year</span>
                    </div>
                    <div className="flex gap-5">
                      <div className="bg-[#1F1F1F] px-5 w-fit py-3 rounded-[50px] flex items-center gap-2">
                        <span className="text-[18px] font-[400] text-[#B3B3B2]">Experience</span>
                        <img src="./Vector (42).png" alt="" />
                        <span className="text-[18px] font-[500] text-[#E6E6E6]">3+ years</span>
                      </div>
                      <div className="bg-[#1F1F1F] px-5 w-fit py-3 rounded-[50px] flex items-center gap-2">
                        <span className="text-[18px] font-[400] text-[#B3B3B2]">Deadline</span>
                        <img src="./Vector (42).png" alt="" />
                        <span className="text-[18px] font-[500] text-[#E6E6E6]">20/11/2025</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[#F9EFEC] text-[24px] font-[500]">Skills</p>
                  <p className="text-[18px] font-[400] text-[#B3B3B2]">Proficiency in SEO, SEM, and social media marketing, experience with analytics tools (Google Analytics), content marketing.</p>
                  <button className="py-3 px-8 bg-[#0A84FF] rounded-xl text-[white] text-[14px] font-[600] w-fit mt-auto">Apply Now</button>
                </div>
              </div>

              <div className="w-[680px] h-[600px] bg-[#1A1A1A] rounded-2xl p-10">
                <div className="flex flex-col gap-10">
                  <div className="flex items-center gap-5">
                    <img src={img4} alt="" />
                    <p className="text-[30px] font-[500]">Project Manager</p>
                  </div>
                  <div className="flex flex-col gap-5">
                    <div className="bg-[#1F1F1F] px-5 w-fit py-3 rounded-[50px] flex items-center gap-2">
                      <span className="text-[18px] font-[400] text-[#B3B3B2]">Salary</span>
                      <img src="./Vector (42).png" alt="" />
                      <span className="text-[18px] font-[500] text-[#E6E6E6]">$60,000 - $80,000 per year</span>
                    </div>
                    <div className="flex gap-5">
                      <div className="bg-[#1F1F1F] px-5 w-fit py-3 rounded-[50px] flex items-center gap-2">
                        <span className="text-[18px] font-[400] text-[#B3B3B2]">Experience</span>
                        <img src="./Vector (42).png" alt="" />
                        <span className="text-[18px] font-[500] text-[#E6E6E6]">5+ years</span>
                      </div>
                      <div className="bg-[#1F1F1F] px-5 w-fit py-3 rounded-[50px] flex items-center gap-2">
                        <span className="text-[18px] font-[400] text-[#B3B3B2]">Deadline</span>
                        <img src="./Vector (42).png" alt="" />
                        <span className="text-[18px] font-[500] text-[#E6E6E6]">05/12/2025</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[#F9EFEC] text-[24px] font-[500]">Skills</p>
                  <p className="text-[18px] font-[400] text-[#B3B3B2]">Strong organizational and communication skills, ability to manage timelines, Agile project management methodologies.</p>
                  <button className="py-3 px-8 bg-[#0A84FF] rounded-xl text-[white] text-[14px] font-[600] w-fit mt-auto">Apply Now</button>
                </div>
              </div>

            </div>
          </section>

          <section className="w-[1300px] m-auto bg-[#1A1A1A] py-10 rounded-[50px] shadow-[0_0_50px_rgba(0,123,255,0.4)] flex flex-col items-center gap-5 mt-30 mb-20">
            <p className="text-[36px] font-[600]">Ready to discuss</p>
            <p className="text-[20px] font-[500]">Your Product Needs With <span className="text-[#0A84FF]">Catalyst Analytic</span> Experts?</p>
            <button className="py-3 px-15 bg-[#0A84FF] w-fit rounded-xl text-[white] text-[14px] font-[600]">Get In Touch</button>
          </section>
        </main>
      </div>
    </>
  )
}

export default Careers