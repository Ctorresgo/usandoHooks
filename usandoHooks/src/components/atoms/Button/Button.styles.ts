import { StyleSheet } from 'react-native';
import { spacing, typography } from '../../../themes';

export const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 999,
    width: 72,
    height: 72,
    margin: spacing.xs,
  },
  label: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
  },
});