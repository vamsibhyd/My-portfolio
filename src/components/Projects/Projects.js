import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

function Projects() {
  return (
    <Container fluid className="project-section">
  <Particle />
  <Container>
    <h1 className="project-heading">
      My Recent <strong className="purple">Works </strong>
    </h1>
    <p style={{ color: "white" }}>
      Here are a few projects I've worked on recently.
    </p>

    <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
      
      {/* Sorting Visualizer */}
      <Col md={4} className="project-card">
        <ProjectCard
          isBlog={false}
          title="Sorting Visualizer"
          description="A visual representation of various sorting algorithms like Bubble Sort, Selection Sort, and Quick Sort. Built using Java to help understand algorithm behavior and time complexity through animations."
          ghLink="https://github.com/your-username/sorting-visualizer"
        />
      </Col>

      {/* AI Powered Calculator */}
      <Col md={4} className="project-card">
        <ProjectCard
          isBlog={false}
          title="AI Powered Calculator"
          description="An intelligent calculator that allows users to draw or write mathematical problems and get solutions. Built using React and integrated with Gemini API for solving complex expressions."
          ghLink="https://github.com/your-username/ai-calculator"
        />
      </Col>

      {/* Chess Engine */}
      <Col md={4} className="project-card">
        <ProjectCard
          isBlog={false}
          title="Intelligent Chess Engine"
          description="Developed during my internship, this project uses Minimax algorithm with Alpha-Beta Pruning to simulate intelligent gameplay decisions. Focused on optimizing performance and decision-making logic."
          ghLink="https://github.com/your-username/chess-engine"
        />
      </Col>

    </Row>
  </Container>
</Container>
  );
}

export default Projects;
