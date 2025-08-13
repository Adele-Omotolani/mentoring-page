import React  from "react";
import "./ThirdSec.css"
import ThirdSecCard from "./ThirdSecCard";


const ThirdSec:React.FC = () =>{
    return (
      <>
        <div className="ThirdSecHolder">
          <div className="ThirdupText">
            <h4>MENTORING GOALS</h4>
            <h1>Popular Mentors</h1>
            <p>
              Do you want to move on next step? Choose your most popular leaning
              mentors, it will help you to achieve your professional goals.
            </p>
          </div>
          <div className="ThirddownText">
            <ThirdSecCard />
          </div>
          <div className="carousel">
            <button className="line1" style={{ backgroundColor: "#1E88E5" }}></button>
            <button className="line1"></button>
            <button className="line1"></button>
          </div>
        </div>
      </>
    );
}
export default ThirdSec