import React from 'react'
import '/src/App.css'
import imagetouch from "../assets/imagetouch.png"


function Section3() {
    



return (
<>




<div className='relative'>

<div className='bg-[linear-gradient(90deg,#b03a7a_0%,#8a3fae_45%,#5b3fc4_100%)] pb-44'>

<div className='w-full max-w-7xl mx-auto'>
<div className='flex items-center justify-between'>

<div className='bg-cover w-120 h-100' style={{backgroundImage : `url(${imagetouch})`}}></div>





<div className='mt-14'>

<h1 className='text-4xl font-bold text-white mb-8'>Get In Touch</h1>




<div className='inline-flex flex-col gap-y-2'>
<div className='flex gap-2'>
<input type="text" placeholder='First Name' className='placeholder-white inputs bg-white/20 border border-white/25 rounded-xl py-3 pe-12 ps-4 font-semibold'/>
<input type="text" placeholder='Last Name' className='placeholder-white inputs bg-white/20 border border-white/25 rounded-xl py-3 pe-12 ps-4 font-semibold'/>
</div>
<div className='flex gap-2'>
<input type="email" placeholder='Email Address' className='placeholder-white inputs bg-white/20 border border-white/25 rounded-xl py-3 pe-12 ps-4 font-semibold'/>
<input type="number" placeholder='Phone No.' className='placeholder-white inputs no-spinner bg-white/20 border border-white/25 rounded-xl py-3 pe-12 ps-4 font-semibold'/>
</div>
<textarea placeholder='Message' className='inputs placeholder-white bg-white/20 border border-white/25 rounded-xl py-2.5 pe-8 ps-4 font-semibold' rows={7}></textarea>
</div>


<button className='overflow-hidden rounded-[5px] text-black bg-white text-center py-3 px-9 block mt-5 font-bold send-button group'><span className='group-hover:text-white transition duration-700 relative z-10'>Send</span></button>

</div>





</div>
</div>
</div>








<div className='max-w-7xl mx-auto w-full middlediv'>

<div className='bg-white py-18 rounded-3xl flex items-center justify-center gap-7'>


<p className='font-bold text-3xl text-black '>See My Projects At Once & leave<br></br> Here Your E-mail Address</p>


<div className='relative'>
<input type="email" placeholder='Email Address' className='outline-none border-2 border-purple-900 py-5 rounded-xl ps-3 w-125 placeholder:text-shadow-gray-800'/>
<button className='text-white cursor-pointer bg-[linear-gradient(90deg,#5a189a,#9d4edd)] px-13 rounded-2xl py-4 absolute right-1 top-1/2 -translate-y-1/2'>Submit</button>
</div>



</div>

</div>










<div className='bg-[linear-gradient(135deg,#0d0d0d,#2c0d4a,#3b1a70)] w-full h-[45vh]'>

<div className="mx-auto max-w-7xl w-full">
<div className="flex justify-between translate-y-52">

<h1 className='font-bold text-4xl text-white cursor-pointer'>
<a href="#" className='text-purple-600'>Portfolio</a>
</h1>



<div className='flex flex-col'>
<div className='ms-9 flex items-center justify-end gap-2'>
<div className='border border-gray-400 circle-icons group transition duration-300 cursor-pointer w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center'><i className="fab fa-linkedin-in text-white group-hover:text-black z-10"></i></div>
<div className='border border-gray-400 circle-icons group transition duration-300 cursor-pointer w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center'><i className="fab fa-facebook-f text-white group-hover:text-black z-10"></i></div>
<div className='border border-gray-400 circle-icons group transition duration-300 cursor-pointer w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center'><i className="fab fa-instagram text-white group-hover:text-black z-10"></i></div>
<div className='border border-gray-400 circle-icons group transition duration-300 cursor-pointer w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center'><i className="fab fa-github text-white group-hover:text-black z-10"></i></div>
</div>


<div>
<p className="text-gray-500 font-semibold pt-5">--© Copyrights 2024-- All Rights Reserved Here By Mazen Ahmed Abdelatty</p>
</div>
</div>





</div>





</div>
</div>
</div>








</>
)
}

export default Section3