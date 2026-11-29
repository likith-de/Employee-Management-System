import axios from 'axios';

// Set REACT_APP_API_BASE_URL in the hosting provider for production.
// Local development falls back to the Spring Boot API on port 8080.
const EMPLOYEE_API_BASE_URL =
    `${process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080/api/v1'}/employees`;

class EmployeeService {
    getEmployees() {
        return axios.get(EMPLOYEE_API_BASE_URL);
    }

    createEmployee(employee) {
        return axios.post(EMPLOYEE_API_BASE_URL, employee);
    }

    getEmployeeById(employeeId) {
        return axios.get(`${EMPLOYEE_API_BASE_URL}/${employeeId}`);
    }

    updateEmployee(employee, employeeId) {
        return axios.put(`${EMPLOYEE_API_BASE_URL}/${employeeId}`, employee);
    }

    deleteEmployee(employeeId) {
        return axios.delete(`${EMPLOYEE_API_BASE_URL}/${employeeId}`);
    }
}

export default new EmployeeService();
