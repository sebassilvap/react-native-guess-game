import { Text, StyleSheet } from 'react-native';

import Colors from '../../constants/colors';

const InstructionText = ({ children, style }) => {
  // - simulate "cascading styles" using style as prop
  // - we can override the main style defined in const styles here
  return <Text style={[styles.instructionText, style]}>{children}</Text>;
};

export default InstructionText;

// styles
const styles = StyleSheet.create({
  instructionText: {
    fontFamily: 'open-sans',
    color: Colors.accent500,
    fontSize: 24
  }
});
