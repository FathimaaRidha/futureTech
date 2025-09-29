import React from "react";
import './Speakers.css';

const Speakers = () => (
  <section id="speakers">
    <div className="speakers-container">
      <div className="speaker-card">
        <img 
          src="https://img.freepik.com/free-photo/lifestyle-people-emotions-casual-concept-confident-nice-smiling-asian-woman-cross-arms-chest-confident-ready-help-listening-coworkers-taking-part-conversation_1258-59335.jpg" 
          width="250" 
          height="250" 
          alt="Dr. Alice"
        />
        <h2>Dr. Alice</h2>
        <p>AI researcher</p>
      </div>
      <div className="speaker-card">
        <img 
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-ZHqWA3ajb0g2TmGMYzSoRpiR5HqjelAKfw&s" 
          width="250" 
          height="250" 
          alt="Dr. Samantha"
        />
        <h2>Dr. Samantha</h2>
        <p>Cyber Security</p>
      </div>
    </div>
  </section>
);

export default Speakers;
