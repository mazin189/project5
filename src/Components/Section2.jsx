import React from 'react'
import '/src/App.css'
import imagetouch from "../assets/imagetouch.png"

function Section2() {
    



return (
<>




<div className='bg-[linear-gradient(90deg,#b03a7a_0%,#8a3fae_45%,#5b3fc4_100%)] pb-12 mt-14'>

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



</>
)
}

export default Section2