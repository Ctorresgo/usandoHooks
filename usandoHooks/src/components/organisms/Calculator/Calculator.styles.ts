import { StyleSheet } from 'react-native';
import { colors, spacing } from '../../../themes';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.screen,
    padding: spacing.md,
    borderRadius: 24,
    flex: 1,
    justifyContent: 'flex-end',
  },
});