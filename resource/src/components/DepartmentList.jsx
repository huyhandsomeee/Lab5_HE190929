import React from 'react';
import { Container, Form } from 'react-bootstrap';
import { useAppContext } from '../provider/AppProvider';

function DepartmentList() {
    const { departments, activeDepartments, toggleDepartmentFilter } = useAppContext();
    return (
        <Container className="p-0">
            <h4 className="bg-black text-white p-2 rounded">Department Filter</h4>
            <Form className="mt-2 ps-1">
                {departments.map((dept) => (
                    <Form.Check
                        key={dept.id}
                        type="checkbox"
                        id={`dept-${dept.id}`}
                        className="mb-2"
                        label={dept.depName}
                        value={dept.id}
                        checked={activeDepartments.includes(String(dept.id))}
                        onChange={() => toggleDepartmentFilter(dept.id)}
                    />
                ))}
            </Form>
        </Container>
    );
}

export default DepartmentList;
