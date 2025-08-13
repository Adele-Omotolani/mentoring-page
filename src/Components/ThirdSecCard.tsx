import React from "react";
import "./ThirdSecCard.css"
import { SlLocationPin } from "react-icons/sl";
import { FaStar } from "react-icons/fa6";

import user1 from "../assets/user1.jpeg"
import user2 from "../assets/user2.jpeg";
import user3 from "../assets/user3.jpeg";
import user4 from "../assets/user4.jpeg";

const ThirdSecCard:React.FC =()=>{
    return (
      <>
        <div className="Card">
          <div>
            <img src={user1} alt="" className="Pics" />
          </div>
          <div className="Userinfo">
            <h2 className="name">Donna Yancey</h2>
            <p className="job">Digital Marketer</p>
            <div className="icon">
              <FaStar size={15} color="#F5B716"/>
              <FaStar size={15} color="#F5B716"/>
              <FaStar size={15} color="#F5B716"/>
              <FaStar size={15} color="#F5B716"/>
              <FaStar size={15} color="#F5B716"/>

              <p>4.4</p>
            </div>
            <p className="location">
              <div
                className="icon1"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <SlLocationPin size={15} />
              </div>
              Paris, France
            </p>
          </div>
        </div>
        <div className="Card">
          <div>
            <img src={user2} alt="" className="Pics" />
          </div>
          <div className="Userinfo">
            <h2 className="name">James Amen</h2>
            <p className="job">UNIX, Calculus, Trigonometry</p>
            <div className="icon">
              <FaStar size={15} color="#F5B716"/>
              <FaStar size={15} color="#F5B716"/>
              <FaStar size={15} color="#F5B716"/>
              <FaStar size={15} color="#F5B716"/>
              <FaStar size={15} color="#F5B716"/>
              <p>5.0</p>
            </div>
            <p className="location">
              <div
                className="icon1"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <SlLocationPin size={15} />
              </div>
              Paris, France
            </p>
          </div>
        </div>
        <div className="Card">
          <div>
            <img src={user3} alt="" className="Pics" />
          </div>
          <div className="Userinfo">
            <h2 className="name">Marvin Downey</h2>
            <p className="job">ASP.NET,Computer Gaming</p>
            <div className="icon">
              <FaStar size={15} color="#F5B716"/>
              <FaStar size={15} color="#F5B716"/>
              <FaStar size={15} color="#F5B716"/>
              <FaStar size={15} color="#F5B716"/>
              <FaStar size={15} color="#F5B716"/>
              <p>5.0</p>
            </div>
            <p className="location">
              <div
                className="icon1"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <SlLocationPin size={15} />
              </div>
              Newyork, USA
            </p>
          </div>
        </div>
        <div className="Card">
          <div>
            <img src={user4} alt="" className="Pics" />
          </div>

          <div className="Userinfo">
            <h2 className="name">Betty Hairston</h2>
            <p className="job">Computer Programming</p>
            <div className="icon">
              <FaStar size={15} color="#F5B716"/>
              <FaStar size={15} color="#F5B716"/>
              <FaStar size={15} color="#F5B716"/>
              <FaStar size={15} color="#F5B716"/>
              <FaStar size={15} color="#F5B716"/>
              <p>4.4</p>
            </div>
            <p className="location">
              <div
                className="icon1"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <SlLocationPin size={15} />
              </div>
              Paris, France
            </p>
          </div>
        </div>
      </>
    );
}
export default ThirdSecCard