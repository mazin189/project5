import React, { useEffect, useState } from 'react'
import '/src/App.css'
import { Link } from 'react-scroll'

function Navbar() {
    



const [scrolled , setScrolled] = useState(false)
useEffect(() =>{
const handleScroll = () =>{
if(window.scrollY > 50){
setScrolled(true)
}else{
setScrolled(false)
}
}


window.addEventListener("scroll" , handleScroll)


},[])











return (
<>




<div className={`fixed transition duration-500 z-1000 top-0 h-24 w-full flex items-center justify-between ${scrolled ? "bg-black" : "bg-transparent"}`}>
<div className="max-w-6xl mx-auto w-full">
<div className="flex items-center justify-between">


<h1 className='font-bold text-4xl text-white cursor-pointer'>
<a href="#" className='text-purple-600'>Portfolio</a>
</h1>



<div className='flex items-center'>
<ul className="flex items-center" style={{gap : "50px"}}>
<li className='text-gray-200 text-2xl hover:text-white cursor-pointer transition duration-300' style={{fontSize : "20px"}}>
<a href="#">Home</a>
</li>
<li className='text-gray-200 text-2xl hover:text-white cursor-pointer transition duration-300' style={{fontSize : "20px"}}>
<a href="#2">Skills</a>
</li>
<li className='text-gray-200 text-2xl hover:text-white cursor-pointer transition duration-300' style={{fontSize : "20px"}}>
<a href="#3">Projects</a>  
</li>
</ul>





<div className='ms-9 flex items-center gap-2'>


<div className='border border-gray-400 circle-icons group transition duration-300 cursor-pointer w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center'><i className="fab fa-linkedin-in text-white group-hover:text-black z-10"></i></div>
<div className='border border-gray-400 circle-icons group transition duration-300 cursor-pointer w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center'><i className="fab fa-facebook-f text-white group-hover:text-black z-10"></i></div>
<div className='border border-gray-400 circle-icons group transition duration-300 cursor-pointer w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center'><i className="fab fa-instagram text-white group-hover:text-black z-10"></i></div>
<div className='border border-gray-400 circle-icons group transition duration-300 cursor-pointer w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center'><i className="fab fa-github text-white group-hover:text-black z-10"></i></div>


</div>






<div className='cursor-pointer group letsconnect-div ms-3 border-[0.5px] text-white border-white font-semibold py-2.5 px-5'><span className='group-hover:text-black z-10 relative transition duration-800'>Let's Connect</span></div>
</div>












</div>




</div>



</div>







</>
)
}

export default Navbar