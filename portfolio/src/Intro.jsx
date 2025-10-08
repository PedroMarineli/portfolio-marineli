import React from 'react';
import introImage from './assets/intro.png'; 

const App = () => {
    return (
        <div className='flex flex-col items-center justify-center h-[93vh] bg-blue-700 m-8 rounded-box text-amber-50 gap-4 glass'>
            <img src={introImage} alt="intro picture" className='mask mask-squircle w-44'/>
            <p className='text-2xl'>Sofware Engineer</p>
        </div>
    );
};

export default App;