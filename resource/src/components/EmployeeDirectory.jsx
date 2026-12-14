import React from 'react';
import { Button, Container, Form, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAppContext } from '../provider/AppProvider';

function EmployeeDirectory() {
    const {
        employees,
        departments,
        projects,
        workons,
        activeDepartments,
        queryText,
        setQueryParam,
    } = useAppContext();

    const getDepartmentName = (deptId) => {
        const foundDept = departments.find((d) => String(d.id) === String(deptId));
        return foundDept ? foundDept.depName : "";
    };
    const getDependentCount = (emp) => {
        return emp.dependents ? emp.dependents.length : 0;
    };
    const getFullName = (emp) => {
        return `${emp.empName.lastName} ${emp.empName.firstName}`;
    };
    const formatProjectHours = (empId) => {
        const assignedWork = workons.filter((w) => String(w.empId) === String(empId));
        if (assignedWork.length === 0) return "Has not particiapted";
        const projectTags = assignedWork.map((w) => {
            const matchedProj = projects.find((p) => String(p.id) === String(w.proId));
            const title = matchedProj ? matchedProj.proName : `Project ${w.proId}`;
            return `${title}(${w.workHours})`;
        });
        const sumHours = assignedWork.reduce((acc, item) => acc + Number(item.workHours || 0), 0);
        return `${projectTags.join(", ")}Total Hour: ${sumHours}`;
        
    };

    const normalizedQuery = queryText.trim().toLowerCase();

    const displayedEmployees = employees
        .filter((emp) => {
            const matchesDept =
                activeDepartments.length === 0 ||
                activeDepartments.includes(String(emp.depId));
            const fullName = `${emp.empName.firstName} ${emp.empName.lastName}`.toLowerCase();
            const reverseName = `${emp.empName.lastName} ${emp.empName.firstName}`.toLowerCase();
            const deptTitle = getDepartmentName(emp.depId).toLowerCase();
            const matchesSearch =
                normalizedQuery === "" ||
                fullName.includes(normalizedQuery) ||
                reverseName.includes(normalizedQuery) ||
                String(emp.id).toLowerCase().includes(normalizedQuery) ||
                deptTitle.includes(normalizedQuery);
            return matchesDept && matchesSearch;
        })
        .sort((a, b) => Number(b.empSalary) - Number(a.empSalary));

    return (
        <Container className="p-0">
            <h2 className="fw-bold mb-3">Employee Directory</h2>
            <Form.Control
                type="text"
                className="mb-3"
                placeholder="Search by Employee Name(e.g 'An','Tran')"
                value={queryText}
                onChange={(e) => setQueryParam("search", e.target.value)}
            />
            <Table striped bordered hover responsive>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Full Name</th>
                        <th>Salary</th>
                        <th>Department</th>
                        <th>Dependents</th>
                        <th>Participating Project(Total Hour)</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {displayedEmployees.map((emp) => (
                        <tr key={emp.id}>
                            <td>{emp.id}</td>
                            <td>{getFullName(emp)}</td>
                            <td>{emp.empSalary} VNĐ</td>
                            <td>{getDepartmentName(emp.depId)}</td>
                            <td className="text-center">
                               
                                    {getDependentCount(emp)}
                               
                            </td>
                            <td>{formatProjectHours(emp.id)}</td>
                            <td>
                                <div className="d-flex gap-1">
                                    <Button as={Link} to={`/employees/${emp.id}`} size="sm" variant="primary">Detail</Button>
                                    <Button as={Link} to={`/employees/${emp.id}/edit`} size="sm" variant="secondary">Edit</Button>
                                    <Button size="sm" variant="danger">Delete</Button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </Container>
    );
}

export default EmployeeDirectory;
