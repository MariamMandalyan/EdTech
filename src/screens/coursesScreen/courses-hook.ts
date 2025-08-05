import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import {
  itemSelector,
  selectedTagSelector,
  statusSelector,
} from "../../selectors/courssesSelector";
import { getCourses, setSelectedTag } from "../../redux/slices/coursesSlice";

export default () => {
  const dispatch = useDispatch<Dispatch<any>>();
  const [modalVisible, setModalVisible] = useState(false);
  const items = useSelector(itemSelector);
  const selectedTag = useSelector(selectedTagSelector);
  const status = useSelector(statusSelector);

  useEffect(() => {
    dispatch(getCourses());
  }, []);

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    items.forEach((course) => {
      course.tags.forEach((tag: string) => tagSet.add(tag));
    });
    return ["Все темы", ...Array.from(tagSet)];
  }, [items]);

  const filteredCourses = useMemo(() => {
    if (selectedTag === "Все темы") return items;
    return items.filter((course) => course.tags.includes(selectedTag));
  }, [items, selectedTag]);

  const handleSetSelectedTag = (tag: string) => {
    dispatch(setSelectedTag(tag));
  };

  return {
    allTags,
    filteredCourses,
    modalVisible,
    status,
    selectedTag,
    handleSetSelectedTag,
    setModalVisible,
  };
};
