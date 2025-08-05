import React from "react";
import { View, Text, TouchableOpacity, FlatList, Modal } from "react-native";
import styles from "./tagSelector.style";

interface Props {
  visible: boolean;
  onClose: () => void;
  allTags: string[];
  selected: string;
  setSelectedTag: (tag: string) => void;
}

const TagSelector: React.FC<Props> = ({
  visible,
  onClose,
  allTags,
  selected,
  setSelectedTag,
}) => {
  const handleSelect = (tag: string) => {
    onClose();
    setSelectedTag(tag);
  };

  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.container}>
        <Text style={styles.title}>Выбор темы</Text>
        <FlatList
          data={allTags}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.tag, selected === item && styles.activeTag]}
              onPress={() => handleSelect(item)}
            >
              <Text
                style={[styles.tagText, selected === item && styles.activeText]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
        <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
          <Text style={styles.closeText}>X</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default TagSelector;
