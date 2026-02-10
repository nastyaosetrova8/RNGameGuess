import {
  useWindowDimensions,
  Image,
  StyleSheet,
  Text,
  View,
  ScrollView,
} from "react-native";
import Colors from "@/constants/Colors";
import Title from "../ui/Title";
import MainButton from "../ui/MainButton";

const OverGameScreen = ({
  roundsNumber,
  userNumber,
  onStartNewGame,
}: {
  roundsNumber: number;
  userNumber: number;
  onStartNewGame: () => void;
}) => {
  const { width, height } = useWindowDimensions();

  let imgSize = 300;

  if (width < 380) {
    imgSize = 150;
  }

  if (height < 440) {
    imgSize = 80;
  }

  const imgStyle = {
    width: imgSize,
    height: imgSize,
    borderRadius: imgSize / 2,
  };

  return (
    <ScrollView style={styles.screen}>
      <View style={styles.rootContainer}>
        <Title>GAME OVER!</Title>
        <View style={[styles.imgContainer, imgStyle]}>
          <Image
            style={styles.image}
            source={require("@/assets/images/backgroundGameOver.png")}
          />
        </View>
        <View>
          <Text style={styles.summaryText}>
            Your phone needed{" "}
            <Text style={styles.highlightText}>{roundsNumber}</Text> rounds to
            guess the number{" "}
            <Text style={styles.highlightText}>{userNumber}</Text>.
          </Text>
          <MainButton onPress={onStartNewGame}>Start New Game</MainButton>
        </View>
      </View>
    </ScrollView>
  );
};

export default OverGameScreen;

// const deviceWidth = Dimensions.get("window").width;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  rootContainer: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  imgContainer: {
    // width: deviceWidth < 380 ? 150 : 300,
    // height: deviceWidth < 380 ? 150 : 300,
    // borderRadius: deviceWidth < 380 ? 75 : 150,
    borderWidth: 3,
    borderColor: Colors.primary800,
    overflow: "hidden",
    margin: 36,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  summaryText: {
    fontFamily: "open-sans",
    fontSize: 24,
    textAlign: "center",
    marginBottom: 24,
  },
  highlightText: {
    fontFamily: "open-sans-nold",
    color: Colors.primary500,
  },
});
