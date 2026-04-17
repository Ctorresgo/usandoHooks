import React from 'react';
import { Pressable, Text } from 'react-native';
import { colors } from '../../../themes';
import { styles } from './Button.styles';

type ButtonVariant = 'number' | 'operator' | 'action' | 'equals';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
};

const VARIANTS: Record<ButtonVariant, { bg: string; text: string }> = {
  number:   { bg: colors.background.card,  text: colors.text.primary },
  operator: { bg: colors.primary,          text: colors.text.inverse },
  action:   { bg: colors.background.muted, text: colors.text.primary },
  equals:   { bg: colors.success,          text: colors.text.inverse },
};

export const Button = ({ label, onPress, variant = 'number' }: ButtonProps) => {
  const v = VARIANTS[variant];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: v.bg,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <Text style={[styles.label, { color: v.text }]}>
        {label}
      </Text>
    </Pressable>
  );
};