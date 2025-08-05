import { createSlice } from '@reduxjs/toolkit';
import { AppDispatch } from '../../store';
import { ICourses } from '../types';
import mainApi from './mainInstance';

export interface CourseState {
  items: ICourses[];
  selectedTag: string;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: CourseState = {
  items: [],
  selectedTag: 'Все темы',
  status: 'idle',
};

export const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    setSelectedTag(state, action) {
      state.selectedTag = action.payload;
    },
    setCourses(state, action) {
      state.items = action.payload;
    },
    setStatus(state, action) {
      state.status = action.payload;
    },
  },
});

export const { setSelectedTag, setCourses, setStatus } = coursesSlice.actions;

export const getCourses = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(setStatus('loading'));
    const response = await mainApi.get('/docs/courses.json');
    dispatch(setCourses(response.data));
    dispatch(setStatus('succeeded'));
  } catch (err: any) {
    dispatch(setStatus('failed'));
    console.error('Failed to fetch courses:', err);
  }
};

export default coursesSlice.reducer;
