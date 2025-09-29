import { Pressable, StyleSheet, Text, View } from "react-native";

export default function MainButton({
  children,
  onPress,
}: {
  children: string;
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
        android_ripple={{ color: "#640233" }}
      >
        <Text style={styles.textBtn}>{children}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainerBtn: {
    margin: 4,
    borderRadius: 28,
    overflow: "hidden",
  },
  innerContainerBtn: {
    backgroundColor: "#72063c",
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
