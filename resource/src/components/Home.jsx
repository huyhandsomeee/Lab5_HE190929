import { Alert, Col, Container, Row } from "react-bootstrap";
import { useAppContext } from "../provider/AppProvider";
import DepartmentList from "./DepartmentList";
import EmployeeDirectory from "./EmployeeDirectory";

const Home = () => {
    const { connectionError } = useAppContext();

    return (
        <Container className="mt-3">
            {connectionError && <Alert variant="danger">{connectionError}</Alert>}
            <Row>
                <Col md={3}>
                    <DepartmentList />
                </Col>
                <Col md={9}>
                    <EmployeeDirectory />
                </Col>
            </Row>
        </Container>
    );
};

export default Home;
