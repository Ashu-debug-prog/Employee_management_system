import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getEmployees, deleteEmployee, updateEmployee } from "../../services/employeeService";


export const fetchEmployees = createAsyncThunk(
  "employees/fetchEmployees",
  async () => {
    const response = await getEmployees();
    console.log('Response in thunk:', response.data);
    return response.data;
  }
);


export const removeEmployee = createAsyncThunk(
  "employees/deleteEmployee",
  async (id) => {
    await deleteEmployee(id);
    return id;
  }
);


export const editEmployee = createAsyncThunk(
  "employees/updateEmployee",
  async (employee) => {
    const response = await updateEmployee(employee.id, employee);
    return response.data;
  }
);

const employeeSlice = createSlice({
  name: "employees",
  initialState: {
    list: [],
    totalCount: 0,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder


      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        console.log('Action payload:', action.payload);
        if (Array.isArray(action.payload)) {
          state.list = action.payload;
          state.totalCount = action.payload.length;
        } else if (action.payload && action.payload.data) {
          state.list = action.payload.data;
          state.totalCount = action.payload.totalCount || action.payload.data.length;
        } else {
          state.list = [];
          state.totalCount = 0;
        }
        console.log('State after update:', state);
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })


      .addCase(removeEmployee.fulfilled, (state, action) => {
        state.list = state.list.filter(emp => emp.id !== action.payload);
      })


      .addCase(editEmployee.fulfilled, (state, action) => {
        const updated = action.payload;
        const index = state.list.findIndex(emp => emp.id === updated.id);

        if (index !== -1) {
          state.list[index] = updated;
        }
      });
  }
});

export default employeeSlice.reducer;