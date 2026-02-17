import { Container, Row } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import ClassComponent from "./components/ClassComponent";

function App() {
  return (
    <Container fluid>
      <Row>
        <ClassComponent />
      </Row>
    </Container>
  );
}

export default App;
