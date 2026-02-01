import React from 'react'
import '/src/App.css'
import { Typewriter } from 'react-simple-typewriter'
import { FiArrowRight } from 'react-icons/fi'
import astronautImage from "../assets/astronaut.png"
import { motion } from "framer-motion";


function Hero() {




return (
<>



<div className="max-w-6xl mx-auto w-full">
<div className='pt-52'>


<div className='flex gap-20'>

<div className='w-full max-w-140'>


<button className='border p-2.5 text-white font-bold text-2xl bg-purple-700 '>Welcome All In My Portfolio</button>


<div className='text-white font-bold text-7xl'>Hi! I'm <br></br>Mazen Ahmed Abdelatty, 
<Typewriter
words={["FrontEnd Developer" , "Web Developer" , "React JS Developer"]} 
typeSpeed={200} 
deleteSpeed={200} 
delaySpeed={1000}
loop={0}
cursor
cursorStyle= "|" 
cursorBlinking={false}
cursorColor='#D3D3D3'
/>
</div>


<p className='mt-8 text-gray-400 font-semibold'>Hello Everyone I have 8 months Of Experience In web Development</p>
<div className='transition-[gap] duration-700 hover:gap-3 cursor-pointer mt-11 flex items-center gap-2 text-white'>
<span className='font-semibold text-xl'>Let's Connect</span>
<div className='rounded-full flex items-center justify-center border-2 w-6 h-6'>
<FiArrowRight style={{transform : "scaleX(1.1)"}} />
</div>
</div>


</div>






<div>
<motion.img 
className='w-125'
src={astronautImage}
alt='Astronaut'
animate={{ y: [-20,20,-20] }} 
transition={{duration : 3, repeat: Infinity, ease: "linear"}}
/>

</div>

</div>





</div>





</div>




</>
)
}

export default Hero