import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";

import Card from "@/components/ui/Card";
import MainButton from "@/components/ui/MainButton";
import Colors from "@/constants/Colors";
import Title from "../ui/Title";
import InstructionText from "../ui/InstructionText";
import ButtonsContainer from "../ui/ButtonsContainer";

function StartGameScreen({
  onPickNumber,
}: {
  onPickNumber: (arg0: number) => void;
}) {
  const [enteredNumber, setEnteredNumber] = useState("");

  const { height } = useWindowDimensions();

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
        ],
      );
    }

    onPickNumber(validEnteredNumber);
  }

  function resetInputHandler() {
    setEnteredNumber("");
  }

  const marginTopDimensions = height < 380 ? 30 : 100;

  return (
    <ScrollView style={styles.screen}>
      <KeyboardAvoidingView style={styles.screen} behavior="position">
        <View
          style={[styles.rootContainer, { marginTop: marginTopDimensions }]}
        >
          <Title>Guess My Number</Title>
          <Card>
            <InstructionText>Enter a Number</InstructionText>
            <TextInput
              style={styles.numberInput}
              maxLength={2}
              keyboardType="number-pad"
              autoCapitalize="none"
              autoCorrect={false}
              value={enteredNumber}
              onChangeText={numberInputHandler}
            />
            <ButtonsContainer>
              <View style={styles.btnContainer}>
                <MainButton onPress={resetInputHandler}>Reset</MainButton>
              </View>
              <View style={styles.btnContainer}>
                <MainButton onPress={confirmInputHandler}>Confirm</MainButton>
              </View>
            </ButtonsContainer>
          </Card>
        </View>
      </KeyboardAvoidingView>
    </ScrollView>
  );
}

export default StartGameScreen;

// const deviceHeight = Dimensions.get("window").height;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  rootContainer: {
    flex: 1,
    // marginTop: deviceHeight < 380 ? 30 : 100,
    alignItems: "center",
  },
  numberInput: {
    height: 50,
    width: 50,
    marginVertical: 8,
    fontWeight: "bold",
    fontSize: 32,
    borderBottomColor: Colors.accent500,
    borderBottomWidth: 2,
    color: Colors.accent500,
    textAlign: "center",
  },
  btnContainer: {
    flex: 1,
  },
});
