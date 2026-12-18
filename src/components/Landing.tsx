import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <div className="cgpa-circle" aria-label="CGPA 9.89">
              <span className="cgpa-label">CGPA</span>
              <span className="cgpa-value">9.89</span>
            </div>
            <h2>Hello! I'm</h2>
            <h1>
              PRATIK
              <br />
              <span>NERPAGAR</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>Hacker Enthusiast &</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Web Dev</div>
              <div className="landing-h2-2">DevOps</div>
            </h2>
            <h2>
              <div className="landing-h2-info">DevOps</div>
              <div className="landing-h2-info-1">Web Dev</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
