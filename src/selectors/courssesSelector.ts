import { CourseState } from "../redux/slices/coursesSlice";

export const itemSelector = ({ courses: { items } }: { courses: CourseState }) => items;
export const selectedTagSelector = ({ courses: { selectedTag } }: { courses: CourseState }) => selectedTag;
export const statusSelector = ({ courses: { status } }: { courses: CourseState }) => status;
