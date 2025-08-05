import { StyleSheet, View } from "react-native";
import { Provider } from "react-redux";
import HomeScreen from "./src/screens/coursesScreen/courses";
import { store } from "./src/store";

export default function App() {
  return (
    <View style={styles.container}>
      <Provider store={store}>
        <HomeScreen />
      </Provider>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
