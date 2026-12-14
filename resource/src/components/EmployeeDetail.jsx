import React from "react";
import { Alert, Button, Card, Col, Container, Row, Table } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import { useAppContext } from "../provider/AppProvider";

function EmployeeDetail() {
    const { id } = useParams();
    const { employees, departments, projects, workons, connectionError } = useAppContext();

    const employee = employees.find((emp) => String(emp.id) === String(id));

    if (connectionError) {
        return (
            <Container className="mt-4">
                <Alert variant="danger">{connectionError}</Alert>
                <Button as={Link} to="/" variant="secondary">
                    Back to Directory
                </Button>
            </Container>
        );
    }

    if (employees.length === 0) {
        return (
            <Container className="mt-4">
                <p>Loading employee profile...</p>
            </Container>
        );
    }

    if (!employee) {
        return (
            <Container className="mt-4">
                <Alert variant="warning">Employee not found.</Alert>
                <Button as={Link} to="/" variant="secondary">
                    Quay lại danh sách
                </Button>
            </Container>
        );
    }

    const fullName = `${employee.empName.lastName} ${employee.empName.firstName}`;
    const department = departments.find((d) => String(d.id) === String(employee.depId));
    const departmentName = department ? department.depName : "N/A";
    const dependents = employee.dependents || [];

    const participatingProjects = workons
        .filter((w) => String(w.empId) === String(employee.id))
        .map((w) => {
            const proj = projects.find((p) => String(p.id) === String(w.proId));
            return {
                id: w.id,
                proId: w.proId,
                proName: proj ? proj.proName : `Project ${w.proId}`,
                location: proj && proj.location ? proj.location.join(", ") : "N/A",
                workHours: w.workHours,
            };
        });

    return (
        <Container className="mt-4 mb-5">
            <Card className="shadow-sm">
                <Card.Header className="bg-black text-white d-flex justify-content-between align-items-center">
                    <h3 className="mb-0">Employee Profile: {fullName}</h3>
                </Card.Header>
                <Card.Body>
                    <Row className="mb-4">
                        <Col md={6}>
                            <p className="mb-2">
                                <strong>Mã nhân viên:</strong> {employee.id}
                            </p>
                            <p className="mb-2">
                                <strong>Ngày sinh:</strong> {employee.empBirthdate}
                            </p>
                            <p className="mb-2">
                                <strong>Phòng ban:</strong> {departmentName}
                            </p>
                        </Col>
                        <Col md={6}>
                            <p className="mb-2">
                                <strong>Giới tính:</strong> {employee.empGender}
                            </p>
                            <p className="mb-2">
                                <strong>Mức lương:</strong> {employee.empSalary} VNĐ
                            </p>
                            <p className="mb-2">
                                <strong>Mã người giám sát:</strong>{" "}
                                {employee.supervisorId !== null && employee.supervisorId !== undefined
                                    ? employee.supervisorId
                                    : "None"}
                            </p>
                        </Col>
                    </Row>

                    <h5 className="fw-bold mb-3">Dependents</h5>
                    {dependents.length === 0 ? (
                        <p className="text-muted mb-4">No dependents.</p>
                    ) : (
                        <Table striped bordered hover  className="mb-4">
                            <thead>
                                <tr>
                                    <th>Họ và tên</th>
                                    <th>Ngày sinh</th>
                                    <th>Quan hệ</th>
                                </tr>
                            </thead>
                            <tbody>
                                {dependents.map((dep, index) => (
                                    <tr key={`${dep.fullName}-${index}`}>
                                        <td>{dep.fullName}</td>
                                        <td>{dep.birthDate}</td>
                                        <td>{dep.relationship}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    )}

                    <h5 className="fw-bold mb-3">Participating Projects</h5>
                    {participatingProjects.length === 0 ? (
                        <p className="text-muted mb-4">Has not participated in any projects.</p>
                    ) : (
                        <div className="mb-4">
                            {participatingProjects.map((proj) => (
                                <p key={proj.id} className="mb-1">
                                    {proj.proName}- Assigned hours:{proj.workHours} hours
                                </p>
                            ))}
                        </div>
                    )}

                    <div className="d-flex justify-content-end gap-2">
                        <Button as={Link} to="/" variant="secondary">
                           Quay lại danh sách
                        </Button>
                      
                    </div>  
                </Card.Body>
            </Card>
        </Container>
    );
}

export default EmployeeDetail;
