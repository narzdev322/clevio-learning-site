import './header.css'
import { RiArrowRightLine } from 'react-icons/ri'

const Header = () => {
  return (
   <section id="header">
      <div className="container header__container">
        <h4>WELCOME TO</h4>
        <h1>CLEVIO Learning Site<br />Together Achieve More</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
         Quisquam, quod.</p>
         <div className="header__cta">
            <a href="" className="header__btn">Get Started <RiArrowRightLine/></a>
            <a href="" className="header__btn">View Courses <RiArrowRightLine/></a>
         </div>
      </div>
   </section>
  )
}

export default Header
