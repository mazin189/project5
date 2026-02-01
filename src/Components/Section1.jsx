import React from 'react'
import '/src/App.css'
import img1 from "../assets/img1.webp"
import img2 from "../assets/img2.webp"
import img3 from "../assets/img3.jpg"
import img4 from "../assets/img4.webp"
import img5 from "../assets/img5.webp"
import img6 from "../assets/img6.webp"


function Section1() {
    



return (
<>





<div className='max-w-6xl mx-auto w-full'>
<div className='pb-7 mt-9'>


<div className='mt-5 flex flex-col gap-y-4'>
<div className='flex items-center justify-center gap-5'>
<div className='w-95 h-72 rounded-3xl bg-cover section1-div group' style={{backgroundImage : `url(${img1})`}}>
<div className='text-center z-100 absolute text-white opacity-0 overlay'>
<p className='font-semibold text-[20px]'>Project 1</p>
<p className=''>Simple Design With HTML & CSS</p>
</div>
</div>
<div className='w-95 h-72 rounded-3xl bg-cover section1-div' style={{backgroundImage : `url(${img2})`}}>
<div className='text-center z-100 absolute text-white opacity-0 overlay'>
<p className='font-semibold text-[20px]'>Techno Market</p>
<p className=''>Online Store HTML & CSS3 Design</p>
</div>
</div>
<div className='w-95 h-72 rounded-3xl bg-cover section1-div' style={{backgroundImage : `url(${img3})`}}>
<div className='text-center z-100 absolute text-white opacity-0 overlay'>
<p className='font-semibold text-[20px]'>EduPlatform</p>
<p className=''>Design With Bootstrap 5</p>
</div>
</div>
</div>



<div className='flex items-center justify-center gap-5'>
<div className='w-95 h-72 rounded-3xl bg-cover section1-div' style={{backgroundImage : `url(${img4})`}}>
<div className='text-center z-100 absolute text-white opacity-0 overlay'>
<p className='font-semibold text-[20px]'>Password Generator</p>
<p className=''>Simple Design With HTML & CSS</p>
</div>
</div>
<div className='w-95 h-72 rounded-3xl bg-cover section1-div' style={{backgroundImage : `url(${img5})`}}>
<div className='text-center z-100 absolute text-white opacity-0 overlay'>
<p className='font-semibold text-[20px]'>My Portfolio</p>
<p className=''>Simple Design With HTML & CSS</p>
</div>
</div>
<div className='w-95 h-72 rounded-3xl bg-cover section1-div' style={{backgroundImage : `url(${img6})`}}>
<div className='text-center z-100 absolute text-white opacity-0 overlay'>
<p className='font-semibold text-[20px]'>Online Shopping</p>
<p className=''>Simple Design With HTML & CSS</p>
</div>
</div>
</div>
</div>



</div>
</div>











</>
)
}

export default Section1