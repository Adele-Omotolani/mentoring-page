import React from "react";
import "./Header.css"
import logo from"../assets/logo (1).png"
import { LuChevronDown } from "react-icons/lu";

const Header:React.FC = ()=>{
    return (
      <>
        <header className="headcon">
          <div className="headerWrapper">
            <div className="navs-logo">
              <div>
                <img src={logo} alt="" className="logo" />
              </div>
              <div className="navs">
                <ul>
                  <li style={{color:"blue"}}>
                    Home
                    <div className="Hicon">
                      <LuChevronDown size={20} />
                    </div>
                  </li>
                  <li>
                    Mentor
                    <div className="Hicon">
                      <LuChevronDown size={20} />
                    </div>
                  </li>
                  <li>
                    Mentee
                    <div className="Hicon">
                      <LuChevronDown size={20} />
                    </div>
                  </li>
                  <li>
                    Pages
                    <div className="Hicon">
                      <LuChevronDown size={20} />
                    </div>
                  </li>
                  <li style={{width:"60px"}}>
                    Blog
                    <div className="Hicon">
                      <LuChevronDown size={20} />
                    </div>
                  </li>
                  <li style={{display:"flex",justifyContent:"flex-start"}}>
                    Admin
                    {/* <div className="Hicon">
                      <LuChevronDown size={20} />
                    </div> */}
                  </li>
                </ul>
              </div>
            </div>

            <div className="btns">
              <button className="Fbtn">Login</button>
              <button className="Sbtn">Register</button>
            </div>
          </div>
        </header>
      </>
    );
}
export default Header