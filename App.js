import { useState, useEffect } from 'react';
import { StyleSheet, ImageBackground, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; //? SafeAreaView from react-native is now deprecated
import { LinearGradient } from 'expo-linear-gradient';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen'; //? AppLoading from 'expo-app-loading' is deprecated

// Screens
import StartGameScreen from './screens/StartGameScreen';
import GameScreen from './screens/GameScreen';
import GameOverScreen from './screens/GameOverScreen';

// Constants
import Colors from './constants/colors';

// Important for Loading Fonts
SplashScreen.preventAutoHideAsync();

export default function App() {
  const [userNumber, setUserNumber] = useState();
  const [gameIsOver, setGameIsOver] = useState(true);
  const [guessRounds, setGuessRounds] = useState(0); // initially 0 when the game does not start

  // =====================================================================
  // Font for the App
  // ==> From the DOCS: https://docs.expo.dev/versions/latest/sdk/font/
  // =====================================================================
  const [fontsLoaded, error] = useFonts({
    'open-sans': require('./assets/fonts/OpenSans-Regular.ttf'),
    'open-sans-bold': require('./assets/fonts/OpenSans-Bold.ttf')
  });
  useEffect(() => {
    if (fontsLoaded || error) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, error]);
  if (!fontsLoaded && !error) {
    return null;
  }

  function pickedNumberHandler(pickedNumber) {
    // => here it is not re-rendered twice but once
    // - both states are here in this function
    setUserNumber(pickedNumber);
    setGameIsOver(false);
  }

  function gameOverHandler(numberOfRounds) {
    setGameIsOver(true);
    setGuessRounds(numberOfRounds);
  }

  function startNewGameHandler() {
    setUserNumber(null); // we avoid the screens: GameScreen & GameOverScreen
    setGuessRounds(0);
  }

  // =========================================
  // Change Screens depending on Game State
  // =========================================
  // => StartGameScreen
  let screen = <StartGameScreen onPickNumber={pickedNumberHandler} />;
  // => GameScreen
  if (userNumber) {
    screen = (
      <GameScreen userNumber={userNumber} onGameOver={gameOverHandler} />
    );
  }
  // => GameOverScreen
  if (gameIsOver && userNumber) {
    screen = (
      <GameOverScreen
        userNumber={userNumber}
        roundsNumber={guessRounds}
        onStartNewGame={startNewGameHandler}
      />
    );
  }

  return (
    <LinearGradient
      style={styles.rootScreen}
      colors={[Colors.primary700, Colors.accent500]}
    >
      <ImageBackground
        source={require('./assets/images/background.png')}
        resizeMode='cover' // image extends through whole space
        style={styles.rootScreen}
        imageStyle={styles.backgroundImage}
      >
        <SafeAreaView style={styles.rootScreen}>
          {/* to avoid that the content collapses with nodge of camera for example */}
          {screen}
        </SafeAreaView>
      </ImageBackground>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  rootScreen: {
    flex: 1 // container takes the whole space of screen, oherwise only the space of content
  },
  backgroundImage: {
    // for the ImageBackground in imageStyle
    opacity: 0.15
  }
});
