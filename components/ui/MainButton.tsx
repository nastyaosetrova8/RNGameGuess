import { PropsWithChildren } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Colors from "@/constants/Colors";

function MainButton({
  children,
  onPress,
}: PropsWithChildren & {
  onPress: () => void;
}) {
  return (
    <View style={styles.outerContainerBtn}>
      <Pressable
        style={({ pressed }) =>
          pressed
            ? [styles.innerContainerBtn, styles.pressedBtn]
            : styles.innerContainerBtn
        }
        onPress={onPress}
        android_ripple={{ color: Colors.primary600 }}
      >
        <Text style={styles.textBtn}>{children}</Text>
      </Pressable>
    </View>
  );
}

export default MainButton;

const styles = StyleSheet.create({
  outerContainerBtn: {
    margin: 4,
    borderRadius: 28,
    overflow: "hidden",
  },
  innerContainerBtn: {
    backgroundColor: Colors.primary500,
    paddingVertical: 8,
    paddingHorizontal: 16,
    elevation: 2,
    shadowColor: "black",
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    shadowOpacity: 0.12,
  },
  textBtn: {
    color: "white",
    textAlign: "center",
  },
  pressedBtn: {
    opacity: 0.75,
  },
});
