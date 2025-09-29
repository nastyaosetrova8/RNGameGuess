import MainButton from "@/components/MainButton";
import { useState } from "react";
import { TextInput, View, StyleSheet, Alert } from "react-native";

export default function GameStartScreen({
  onPickNumber,
}: {
  onPickNumber: (arg0: number) => void;
}) {
  const [enteredNumber, setEnteredNumber] = useState("");

  function numberInputHandler(enteredText: string) {
    setEnteredNumber(enteredText);
  }

  function confirmInputHandler() {
    const validEnteredNumber = parseInt(enteredNumber);

    if (
      isNaN(validEnteredNumber) ||
      validEnteredNumber <= 0 ||
      validEnteredNumber > 99
    ) {
      return Alert.alert(
        "Invalid number!",
        "Number has to be a number between 0 and 99",
        [
          {
            text: "Okay",
            style: "destructive",
            onPress: resetInputHandler,
          },
        ]
      );
    }

    onPickNumber(validEnteredNumber);
  }

  function resetInputHandler() {
    setEnteredNumber("");
  }

  return (
    <View style={styles.formContainer}>
      <TextInput
        style={styles.numberInput}
        maxLength={2}
        keyboardType="number-pad"
        autoCapitalize="none"
        autoCorrect={false}
        value={enteredNumber}
        onChangeText={numberInputHandler}
      />
      <View style={styles.btnsContainer}>
        <View style={styles.btnContainer}>
          <MainButton onPress={resetInputHandler}>Reset</MainButton>
        </View>
        <View style={styles.btnContainer}>
          <MainButton onPress={confirmInputHandler}>Confirm</MainButton>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  rootScreen: {
    flex: 1,
  },
  backgroundImage: {
    opacity: 0.15,
  },
  formContainer: {
    marginTop: 100,
    marginHorizontal: 24,
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#3b021f",
    borderRadius: 8,
    elevation: 4,
    shadowColor: "black",
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    shadowOpacity: 0.25,
  },
  numberInput: {
    height: 50,
    width: 50,
    marginVertical: 8,
    fontWeight: "bold",
    fontSize: 32,
    borderBottomColor: "#ddb52f",
    borderBottomWidth: 2,
    color: "#ddb52f",
    textAlign: "center",
  },
  btnsContainer: {
    flexDirection: "row",
  },
  btnContainer: {
    flex: 1,
  },
});
