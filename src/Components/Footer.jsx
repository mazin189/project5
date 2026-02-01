import React, { useState } from 'react'
import '/src/App.css'
import Section1 from './Section1.jsx'
import Section2 from './Section2.jsx'
import Section3 from './Section3.jsx'


function Footer() {
    

const[active , setActive] = useState("btn3")
const[section , setSection] = useState(null)







return (
<>


<div id='3' className='bg-black w-full h-auto'>


<div className='pt-11 text-center'>

<p className='text-white font-semibold text-4xl'>My Projects</p>
<p className='text-gray-500 font-semibold mt-4 mb-7'>My name is Mazen, i live in ismailia, Arasheyet Masr, These are some of my projects.</p>




<div className='bg-[#1e1e1e] rounded-full inline-flex border-gray-600 border overflow-hidden'>
<button onClick={() => {setActive("btn1"); setSection("section1")} } className={`font-bold px-24 py-2.5 button-section btn1-section text-white cursor-pointer  ${active === "btn1" ? "active" : ""}`}><span className='relative z-30'>1st Section</span></button>
<div className='bg-gray-600 w-px'></div>
<button onClick={() => {setActive("btn2"); setSection("section2")}} className={`font-bold px-24 py-2.5 button-section text-white cursor-pointer  ${active === "btn2" ? "active" : ""}`}><span className='relative z-30'>2nd Section</span></button>
<div className='bg-gray-600 w-px'></div>
<button onClick={() => {setActive("btn3"); setSection("section3")}} className={`font-bold px-24 py-2.5 button-section text-white btn3-section cursor-pointer ${active === "btn3" ? "active" : ""}`}><span className='relative z-30'>3rd Section</span></button>
</div>




{section !== "section1" && section !== "section2" && 
<p className='text-gray-500 mt-7 pb-8'>My name is Mazen, i live in Arasheyet Masr, i am 19 years old, These are some of my projects.</p>
}




</div>



{section === "section1" && <Section1/>}
{section === "section2" && <Section2/>}
{section === "section3" && <Section3/>}

</div>







</>
)
}

export default Footer