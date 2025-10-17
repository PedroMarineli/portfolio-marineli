import Githublogo from './assets/github.svg'
import Linkedinlogo from './assets/linkedin.svg'
import Emaillogo from './assets/envelope-fill.svg'

const Header = () => {
    return (
        <div className="navbar bg-amber-500 shadow-sm px-8">
            <div className="navbar-start">
                <div className="dropdown">
                <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                </div>
                <ul
                    tabIndex={0}
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                    <li><a>Home</a></li>
                    <li><a>Projects</a></li>
                    <li><a>Work</a></li>
                    <li><a>About me</a></li>
                </ul>
                </div>
                <a className="btn btn-ghost text-xl font-cal-sans">marineli.tech</a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                <li><a>Home</a></li>
                <li><a>Projects</a></li>
                <li><a>Work</a></li>
                <li><a>About me</a></li>
                </ul>
            </div>
            <div className="navbar-end gap-3">
                <img src={Emaillogo} alt="Email Logo" className='w-8'/>
                <img src={Githublogo} alt="Github Logo" className='w-8'/>
                <img src={Linkedinlogo} alt="LinkedIn Logo" className='w-8'/>
            </div>
        </div>
    );
};

export default Header;