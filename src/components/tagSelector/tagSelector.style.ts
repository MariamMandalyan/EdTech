import { StyleSheet } from "react-native";
import { darkGrey, green, lightBlue, white } from "../../utils/colors";
import { pixel } from "../../utils/native-pixel";

const styles = StyleSheet.create({
  container: {
    padding: pixel(24),
    backgroundColor: white,
    flex: 1,
  },
  title: {
    fontSize: pixel(18),
    fontWeight: "800",
    marginBottom: pixel(18),
    textAlign: "center",
    color: darkGrey,
  },
  tag: {
    paddingVertical: pixel(15),
    paddingHorizontal: pixel(18),
    borderRadius: pixel(12),
    borderWidth: pixel(2),
    borderColor: lightBlue,
    backgroundColor: white,
  },
  activeTag: {
    backgroundColor: green,
    borderColor: green,
  },
  tagText: {
    fontSize: pixel(18),
    color: darkGrey,
    fontWeight: "800",
  },
  activeText: {
    color: white,
  },
  closeBtn: {
    position: "absolute",
    top: pixel(24),
    right: pixel(24),
  },
  closeText: {
    fontSize: pixel(18),
  },
  listContent: {
    gap: pixel(6),
  },
});

export default styles;