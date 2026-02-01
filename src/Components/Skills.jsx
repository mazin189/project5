import React from 'react'
import '/src/App.css'
import { CircularProgressbar , buildStyles } from 'react-circular-progressbar'
import "react-circular-progressbar/dist/styles.css";
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import { Pagination } from 'flowbite-react';



function Skills() {
    


return (
<>







<div id='2' className="max-w-6xl mx-auto w-full">
<div className='pt-52'>

<div className='w-full bg-gray-900 min-h-140 rounded-3xl mb-12'>



<div className='text-center pt-8'>
<p className='text-white text-5xl font-semibold'>Skills</p>
<p className='font-semibold text-gray-400 pt-0.5 text-[18px]' style={{wordSpacing : "1.2px"}}>You Can See My Skills Here</p>
</div>





<div className='mt-30 flex items-center justify-center'>
<div className='w-200'>
<Splide options={{perPage : 3 , perMove : 1 , pagination : false}}>
<SplideSlide>
<div className='w-48 mx-auto'>
<CircularProgressbar
value={90} 
text='90%'
styles={buildStyles({
pathColor: "#7c3aed",
trailColor: "#111827",
textColor: "#fff",
})}
/>
<p className='font-semibold text-white text-center mt-2 text-xl'>Bootstrap</p>
</div>
</SplideSlide>
<SplideSlide>
<div className='w-48 mx-auto'>
<CircularProgressbar
value={95} 
text='95%'
styles={buildStyles({
pathColor: "#7c3aed",
trailColor: "#111827",
textColor: "#fff",
})}
/>
<p className='font-semibold text-white text-center mt-2 text-xl'>React JS</p>
</div>
</SplideSlide>
<SplideSlide>
<div className='w-48 mx-auto'>
<CircularProgressbar
value={90} 
text='90%'
styles={buildStyles({
pathColor: "#7c3aed",
trailColor: "#111827",
textColor: "#fff",
})}
/>
<p className='font-semibold text-white text-center mt-2 text-xl'>JavaScript (ES6+)</p>
</div>
</SplideSlide>
<SplideSlide>
<div className='w-48 mx-auto'>
<CircularProgressbar
value={90} 
text='90%'
styles={buildStyles({
pathColor: "#7c3aed",
trailColor: "#111827",
textColor: "#fff",
})}
/>
<p className='font-semibold text-white text-center mt-2 text-xl'>Responsive Design</p>
</div>
</SplideSlide>
<SplideSlide>
<div className='w-48 mx-auto'>
<CircularProgressbar
value={85} 
text='85%'
styles={buildStyles({
pathColor: "#7c3aed",
trailColor: "#111827",
textColor: "#fff",
})}
/>
<p className='font-semibold text-white text-center mt-2 text-xl'>CSS3</p>
</div>
</SplideSlide>
<SplideSlide>
<div className='w-48 mx-auto'>
<CircularProgressbar
value={80} 
text='80%'
styles={buildStyles({
pathColor: "#7c3aed",
trailColor: "#111827",
textColor: "#fff",
})}
/>
<p className='font-semibold text-white text-center mt-2 text-xl'>HTML5</p>
</div>
</SplideSlide>
<SplideSlide>
<div className='w-48 mx-auto'>
<CircularProgressbar
value={90} 
text='90%'
styles={buildStyles({
pathColor: "#7c3aed",
trailColor: "#111827",
textColor: "#fff",
})}
/>
<p className='font-semibold text-white text-center mt-2 text-xl'>Tailwind CSS</p>
</div>
</SplideSlide>
<SplideSlide>
<div className='w-48 mx-auto'>
<CircularProgressbar
value={90} 
text='90%'
styles={buildStyles({
pathColor: "#7c3aed",
trailColor: "#111827",
textColor: "#fff",
})}
/>
<p className='font-semibold text-white text-center mt-2 text-xl'>FrontEnd Development</p>
</div>
</SplideSlide>
</Splide>
</div>
</div>












</div>





</div>
</div>











</>


)
}
export default Skills