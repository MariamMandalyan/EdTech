import { StyleSheet } from "react-native";
import { purple, transparentBlack, white } from "../../utils/colors";
import { pixel } from "../../utils/native-pixel";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: purple,
    paddingHorizontal: pixel(24),
  },
  dropdownBtn: {
    backgroundColor: transparentBlack,
    paddingVertical: pixel(8),
    borderRadius: pixel(40),
    alignSelf: "center",
    marginBottom: pixel(40),
    paddingHorizontal: pixel(10),
    marginTop: pixel(40),
  },
  dropdownText: {
    fontSize: pixel(12),
    fontWeight: "800",
    color: white,
  },
  loading: {
    color: white,
    textAlign: "center",
    marginTop: pixel(30),
  },
  listContent: {
    gap: pixel(24),
  },
});

export default styles;
