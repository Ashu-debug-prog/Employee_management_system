import axios from "axios";
console.log("employeeService loaded");
const API_URL = "https://localhost:7227/api/employee"; 


export const getEmployees = async () => {
  const response = await axios.get(API_URL);
  return response;
};


export const deleteEmployee = async (id) => {
  return await axios.delete(`${API_URL}/${id}`);
};


export const getEmployeeById = async (id) => {
  try {
    return await axios.get(`${API_URL}/${id}`);
  } catch (error) {
    if (error.response?.status === 404) {
      try {
        return await axios.get(`${API_URL}?id=${id}`);
      } catch (innerError) {
        if (innerError.response?.status === 404) {
          const allResponse = await axios.get(API_URL);
          const employee = allResponse.data.find(
            (item) => String(item.id) === String(id)
          );
          if (employee) {
            return { data: employee };
          }
        }
        throw innerError;
      }
    }
    throw error;
  }
};


export const addEmployee = async (employee) => {
  return await axios.post(API_URL, employee);
};


export const updateEmployee = async (id, employee) => {
  try {
    return await axios.put(`${API_URL}/${id}`, employee);
  } catch (error) {
    const status = error.response?.status;
    if (status === 404 || status === 405) {
      try {
        return await axios.put(API_URL, employee);
      } catch (putError) {
        const putStatus = putError.response?.status;
        if (putStatus === 404 || putStatus === 405) {
          try {
            return await axios.patch(`${API_URL}/${id}`, employee);
          } catch (patchError) {
            throw patchError;
          }
        }
        throw putError;
      }
    }
    throw error;
  }
};