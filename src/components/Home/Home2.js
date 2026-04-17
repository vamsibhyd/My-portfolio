import React from "react";
import { Container, Row, Col } from "react-bootstrap";


function Home2() {
  return (
   <Container
  fluid
  className="home-about-section"
  id="about"
  style={{ padding: "80px 0" }}
>
  <Row style={{ justifyContent: "center" }}>
    <Col
      md={8}
      className="home-about-description"
      style={{ textAlign: "justify", padding: "20px" }}
    >
      <h1 style={{ fontSize: "2.6em", textAlign: "center", marginBottom: "30px" }}>
        LET ME <span className="purple">INTRODUCE</span> MYSELF
      </h1>

      <p className="home-about-body" style={{ lineHeight: "1.8" }}>
        I’m a Software Engineer who enjoys turning ideas into practical and efficient solutions.
        I like building applications that are clean, reliable, and user-friendly.
        <br />
        <br />

        I’m proficient in
        <i>
          <b className="purple">
            {" "}
            Java, C, JavaScript, MySQL, HTML, and CSS{" "}
          </b>
        </i>
        and I’m continuously improving my skills in modern web development.
        <br />
        <br />

        I have hands-on experience developing projects like a
        <b className="purple"> Sorting Visualizer </b> and an
        <b className="purple"> AI Powered Calculator </b>
        using
        <i>
          <b className="purple"> API Integration </b>
        </i>
        during my college.
        <br />
        <br />

        My key areas of interest include
        <i>
          <b className="purple">
            {" "}
            Software Development, Problem Solving, and Web Applications{" "}
          </b>
        </i>.
        <br />
        <br />

        Currently, I enjoy building projects using
        <b className="purple"> Python </b> and improving my understanding of
        modern development practices.
      </p>
    </Col>
  </Row>
</Container>
  );
}
export default Home2;
