import React from "react";
import { View, Text, Image } from "react-native";
import styles from "./courseCard.style";

interface CourseCardProps {
  title: string;
  image: string;
  bgColor: string;
}

const CourseCard: React.FC<CourseCardProps> = ({ title, image, bgColor }) => {

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: image }}
        style={[styles.image, { backgroundColor: bgColor }]}
        resizeMode="contain"
      />
      <View style={styles.labelContainer}>
        <Text style={styles.label}>{title}</Text>
      </View>
    </View>
  );
};

export default React.memo(CourseCard);
