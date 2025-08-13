import React  from "react";
import "./NextSec.css"
import icon1 from "../assets/icon-1.png"
import icon2 from "../assets/icon-2.png";
import icon3 from "../assets/icon-3.png";
import line1 from "../assets/work-icon-01.png"
import line2 from "../assets/work-icon-02.png";

const NextSec:React.FC = () =>{
    return (
      <>
        <div className="nextSecHolder">
          <div className="upText">
            <h4>MENTORING FLOW</h4>
            <h1>How does it works ?</h1>
            <p>
              Are you looking to join online institutions? Now it's very simple,
              Sign up with mentoring
            </p>
          </div>
          <div className="downText">
            <div className="textBox">
              <div className="circle">
                <div className="imgCircle">
                  <img src={icon1} alt="" />
                </div>
              </div>
              <h3>Sign Up</h3>
              <p>
                Are you looking to join online Learning? Now it's very
                simple,Now sign up
              </p>
            </div>
            <div className="lineImg1">
              <img src={line1} alt="" />
            </div>
            <div className="textBox">
              <div className="circle">
                <div
                  className="imgCircle"
                  style={{ backgroundColor: "#F5B716" }}
                >
                  <img src={icon2} alt="" />
                </div>
              </div>
              <h3>Collaborate</h3>
              <p>
                Collaborate on your own timing, by scheduling with mentor
                booking
              </p>
            </div>
            <div className="lineImg2">
              <img src={line2} alt="" />
            </div>
            <div className="textBox">
              <div className="circle">
                <div
                  className="imgCircle"
                  style={{ backgroundColor: "#10B94A" }}
                >
                  <img src={icon3} alt="" />
                </div>
              </div>
              <h3>Improve & Get Back</h3>
              <p>
                you can gather different skill set, and you can become mentor
                too
              </p>
            </div>
          </div>
        </div>
      </>
    );
}
export default NextSec