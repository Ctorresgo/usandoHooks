import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../../themes';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.card,
    padding: spacing.lg,
    borderRadius: 16,
    marginBottom: spacing.md,
    alignItems: 'flex-end',
  },
  expression: {
    fontSize: typography.fontSize.md,
    color: colors.text.muted,
    marginBottom: spacing.xs,
  },
  result: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
  },
});