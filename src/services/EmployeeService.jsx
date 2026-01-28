import axios from "axios";

const API_URL = "http://localhost:8080/api/employees";

export const listEmployees =() =>{
    return axios.get(API_URL);
}

export const createEmployee = (employee) => axios.post(API_URL,employee);

export const getEmployee =(employeeId) => axios.get(API_URL + '/' + employeeId);
export const getEmployeeByCategory =(employeeDept) => axios.get(API_URL + '/c/' + employeeDept);


export const updateEmployee =(employeeId,employee) => axios.put(API_URL + '/' + employeeId,employee);

export const deleteEmployee = (employeeId) => axios.delete(API_URL+'/'+employeeId);