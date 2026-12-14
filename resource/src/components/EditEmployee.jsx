import React, { useEffect, useState } from "react";
import { Alert, Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiClient } from "../lib/axios";
import { useAppContext } from "../provider/AppProvider";

function EditEmployee() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { employees, setEmployees, departments, connectionError } = useAppContext();

    const employee = employees.find((emp) => String(emp.id) === String(id));

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [salary, setSalary] = useState("");
    const [depId, setDepId] = useState("");
    const [gender, setGender] = useState("Male");
    const [errorMessage, setErrorMessage] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (employee) {
            setFirstName(employee.empName?.firstName || "");
            setLastName(employee.empName?.lastName || "");
            setSalary(employee.empSalary !== undefined ? String(employee.empSalary) : "");
            setDepId(employee.depId !== undefined ? String(employee.depId) : "");
            setGender(employee.empGender || "Male");
        }
    }, [employee]);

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
                    Back to Directory
                </Button>
            </Container>
        );
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage("");

        const trimmedFirst = firstName.trim();
        const trimmedLast = lastName.trim();
        const numericSalary = Number(salary);

        if (!trimmedFirst || !trimmedLast) {
            setErrorMessage("First Name and Last Name are required.");
            return;
        }
        if (salary.trim() === "" || Number.isNaN(numericSalary) || numericSalary < 0) {
            setErrorMessage("Salary (VND) must be a valid non-negative number.");
            return;
        }
        if (!depId) {
            setErrorMessage("Please select a department.");
            return;
        }

        const updatedPayload = {
            ...employee,
            empName: {
                firstName: trimmedFirst,
                lastName: trimmedLast,
            },
            empSalary: numericSalary,
            depId: Number(depId),
            empGender: gender,
        };

        try {
            setIsSaving(true);
            const res = await apiClient.put(`/employees/${employee.id}`, updatedPayload);
            setEmployees((prev) =>
                prev.map((item) => (String(item.id) === String(employee.id) ? res.data : item))
            );
            navigate("/");
        } catch (err) {
            setErrorMessage(
                err.response
                    ? `Failed to update employee (status ${err.response.status}).`
                    : "Unable to connect to server to save changes."
            );
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <Container className="mt-4 mb-5">
            <Row className="justify-content-center">
                <Col md={8} lg={6}>
                    <Card className="shadow-sm">
                        <Card.Header className="bg-black text-white">
                            <h3 className="mb-0">Edit Employee Profile</h3>
                        </Card.Header>
                        <Card.Body>
                            {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-3" controlId="editFirstName">
                                    <Form.Label>First Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                        placeholder="Enter first name"
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="editLastName">
                                    <Form.Label>Last Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        value={lastName}
                                        onChange={(e) => setLastName(e.target.value)}
                                        placeholder="Enter last name"
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="editSalary">
                                    <Form.Label>Salary (VND)</Form.Label>
                                    <Form.Control
                                        type="text"
                                        value={salary}
                                        onChange={(e) => setSalary(e.target.value)}
                                        placeholder="Enter salary in VND"
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="editDepartment">
                                    <Form.Label>Department</Form.Label>
                                    <Form.Select
                                        value={depId}
                                        onChange={(e) => setDepId(e.target.value)}
                                        required
                                    >
                                        <option value="" disabled>
                                            Select department
                                        </option>
                                        {departments.map((dept) => (
                                            <option key={dept.id} value={String(dept.id)}>
                                                {dept.depName}
                                            </option>
                                        ))}
                                    </Form.Select>
                                </Form.Group>

                                <Form.Group className="mb-4" controlId="editGender">
                                    <Form.Label>Gender</Form.Label>
                                    <Form.Select
                                        value={gender}
                                        onChange={(e) => setGender(e.target.value)}
                                        required
                                    >
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                    </Form.Select>
                                </Form.Group>

                                <div className="d-flex justify-content-end gap-2">
                                    <Button
                                        variant="secondary"
                                        type="button"
                                        onClick={() => navigate("/")}
                                        disabled={isSaving}
                                    >
                                        Cancel
                                    </Button>
                                    <Button variant="primary" type="submit" disabled={isSaving}>
                                        {isSaving ? "Saving..." : "Save Changes"}
                                    </Button>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default EditEmployee;
