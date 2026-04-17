import React from 'react';
import { View } from 'react-native';
import { Button } from '../../atoms';
import { styles } from './ButtonRow.styles';

type ButtonConfig = {
  label: string;
  variant?: 'number' | 'operator' | 'action' | 'equals';
  onPress: () => void;
};

type ButtonRowProps = {
  buttons: ButtonConfig[];
};

export const ButtonRow = ({ buttons }: ButtonRowProps) => {
  return (
    <View style={styles.row}>
      {buttons.map((btn) => (
        <Button
          key={btn.label}
          label={btn.label}
          onPress={btn.onPress}
          variant={btn.variant}
        />
      ))}
    </View>
  );
};