import React  from "react";
import "./Hero.css"
import { MdOutlineMyLocation } from "react-icons/md";
import { RiSchoolFill } from "react-icons/ri";
import { BiSearchAlt } from "react-icons/bi";

const Hero:React.FC = () =>{
    return (
      <>
        <div className="hero">
          <div className="herobg">
            <div className="text">
              <h1>
                Search Teacher in
                <span style={{ color: "#1E88E5" }}> Mentoring Appointment</span>
              </h1>
              <p>
                Discover the best Mentors & institutions the city nearest to
                you.
              </p>
            </div>

            <div className="inputs">
              {/* input 1 */}
              <div className="first">
                <MdOutlineMyLocation size={23} color="grey" />
                <input type="text" placeholder="Search Location" />
              </div>
              <div className="second">
                <RiSchoolFill size={23} color="grey" />
                <input type="text" placeholder="Search School, Online educational centers, etc"/>
              </div>
              <div className="search">
                <BiSearchAlt size={30} color="white" />
              </div>
            </div>
          </div>
        </div>
      </>
    );
}
export default Hero