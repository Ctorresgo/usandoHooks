import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './Display.styles';

type DisplayProps = {
  expression: string;
  result: string;
};

export const Display = ({ expression, result }: DisplayProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.expression}>{expression}</Text>
      <Text style={styles.result}>{result}</Text>
    </View>
  );
};