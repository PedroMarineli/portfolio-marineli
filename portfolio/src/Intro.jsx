import React from 'react';
import introImage from './assets/intro.png'; 

const App = () => {
    return (
        <div className='flex flex-col items-center justify-center h-[93vh] bg-blue-700 m-8 rounded-4xl text-amber-50 gap-4 '>
            <img src={introImage} alt="intro picture" />
            <p>Sofware Engineer</p>
        </div>
    );
};

export default App;