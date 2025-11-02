import introImage from './assets/intro.png'; 

const App = () => {
     return (
        <div className='[perspective:800px] preserve-3d m-8 md:overflow-clip md:m-0'>
             <div className='flex flex-col items-center justify-center h-[93vh] bg-base-300 rounded-box text-amber-50 gap-4 rotate-x-[-80deg] '>
                <img src={introImage} alt="intro picture" className='mask mask-squircle w-44'/>
                <p className='text-2xl font-saira'>Software Engineer</p>
            </div>

         </div>
    );
};

export default App;