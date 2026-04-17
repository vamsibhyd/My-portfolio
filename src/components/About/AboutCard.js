import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
  Hi everyone! I’m <span className="purple">Bolla Vamsi</span>{" "}
  from <span className="purple">Hyderabad, India</span>.
  <br />
  I’m currently working as a{" "}
  <span className="purple">Associate Software Engineer</span>.
  <br />
  I completed my <span className="purple">B.Tech</span> from{" "}
  <span className="purple">Keshav Memorial Engineering College</span>.
  <br />
  I specialize in{" "}
  <span className="purple">Java, C, MySQL, HTML, and CSS</span>, and I enjoy
  building efficient and scalable applications.
  <br />
  I have also completed an internship at{" "}
  <span className="purple">Teleparadigm Network Ltd</span>, where I worked on
  developing an intelligent chess engine using{" "}
  <span className="purple">Minimax with Alpha-Beta Pruning</span>.
  <br />
  <br />
  Outside of coding, I enjoy exploring new technologies, working on personal
  projects, and improving my problem-solving skills.
</p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games 🎮
            </li>
            <li className="about-activity">
              <ImPointRight /> Reading Novels
            </li>
            <li className="about-activity">
              <ImPointRight /> Travelling
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">Vamsi</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
