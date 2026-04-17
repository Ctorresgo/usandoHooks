import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { Calculator } from '../components/organisms';
import { colors } from '../themes';

export const CalculatorScreen = () => {
  return (
    <SafeAreaView style={styles.screen}>
      <Calculator />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.screen,
  },
});