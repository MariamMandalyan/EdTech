import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import CourseCard from "../../components/courseCard/courseCard";
import TagSelector from "../../components/tagSelector/tagSelector";
import hook from "./courses-hook";
import styles from "./courses.style";

const HomeScreen: React.FC = () => {
  const {
    allTags,
    filteredCourses,
    modalVisible,
    status,
    selectedTag,
    handleSetSelectedTag,
    setModalVisible,
  } = hook();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => setModalVisible(true)}
        style={styles.dropdownBtn}
      >
        <Text style={styles.dropdownText}>{selectedTag}</Text>
      </TouchableOpacity>
      {status === "loading" ? (
        <Text style={styles.loading}>Загрузка...</Text>
      ) : (
        <FlatList
          data={filteredCourses}
          horizontal
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <CourseCard title={item.name} image={item.image} bgColor={item.bgColor}/>
          )}
          contentContainerStyle={styles.listContent}
        />
      )}
      <TagSelector
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        allTags={allTags}
        selected={selectedTag}
        setSelectedTag={handleSetSelectedTag}
      />
    </View>
  );
};

export default HomeScreen;
