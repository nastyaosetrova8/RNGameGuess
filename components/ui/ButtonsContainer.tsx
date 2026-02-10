import { PropsWithChildren } from "react";
import { StyleSheet, View } from "react-native";

function ButtonsContainer({ children }: PropsWithChildren) {
  return <View style={styles.btnsContainer}>{children}</View>;
}

export default ButtonsContainer;

const styles = StyleSheet.create({
  btnsContainer: {
    flexDirection: "row",
  },
});
