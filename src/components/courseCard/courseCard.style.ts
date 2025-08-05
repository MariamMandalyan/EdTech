import { StyleSheet } from "react-native";
import { grey, white } from "../../utils/colors";
import { pixel } from "../../utils/native-pixel";

const styles = StyleSheet.create({
  card: {
    width: pixel(210),
    borderRadius: pixel(24),
    overflow: "hidden",
    backgroundColor: white,
    alignSelf: "flex-start",
  },
  image: {
    height: pixel(162),
    width: "100%",
  },
  labelContainer: {
    backgroundColor: white,
    width: "100%",
    paddingVertical: pixel(12),
    alignItems: "center",
  },
  label: {
    fontWeight: "800",
    fontSize: pixel(14),
    color: grey,
  },
});

export default styles;