import './navbar.css'
import data from './data'
import { RiFacebookBoxFill, RiGraduationCapFill, RiInstagramFill, RiTwitterFill, RiLinkedinFill } from 'react-icons/ri'

const Navbar = () => {
    return (
        <nav>
            {/* For Desktop */}
            <div className="container tn__container">
                <a href="index.html" className='nav__logo'>
                    <span><RiGraduationCapFill size={33}/></span> CLEVIO
                </a>
                <div className="tn__social">
                    <a href=""><RiFacebookBoxFill/></a>
                    <a href=""><RiInstagramFill/></a>
                    <a href=""><RiTwitterFill/></a>
                    <a href=""><RiLinkedinFill/></a>
                </div>
            </div>
            <div className="container nav__container">
                <ul className="nav__menu">
                    {
                        data.map(item => <li key={item.id}><a href={item.link}>{item.title}</a></li>)
                    }
                </ul>
                <button className="nav__btn">Get Certificate</button>
            </div>
        </nav>
    )
}

export default Navbar
