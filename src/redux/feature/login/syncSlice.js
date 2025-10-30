import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  jobs: [],
};

const jobsApiSlice = createSlice({
  name: 'schedulerSync',
  initialState,
  reducers: {
   setJobs: (state, action) => {
      state.jobs = action.payload;
    },
  },
});

export const { setJobs } = jobsApiSlice.actions;
export default jobsApiSlice.reducer;
