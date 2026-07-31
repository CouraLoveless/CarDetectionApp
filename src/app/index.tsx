import { APP_CONFIG } from '@/config/app';
import { theme } from '@/theme';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>YOUR DIGITAL GARAGE</Text>
        </View>

        <Text style={styles.title}>{APP_CONFIG.name}</Text>

        <Text style={styles.subtitle}>{APP_CONFIG.tagline}</Text>

        <View style={styles.scannerPlaceholder}>
          <Text style={styles.scannerLabel}>PHOTO SCANNER</Text>

          <Text style={styles.scannerMessage}>
            Camera setup is coming in Module 3.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  badge: {
    alignSelf: 'flex-start',
    marginBottom: theme.spacing.lg,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.accent,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  badgeText: {
    color: theme.colors.textOnAccent,
    fontSize: theme.fontSizes.overline,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: theme.fontSizes.display,
    fontWeight: '900',
    letterSpacing: -2,
  },
  subtitle: {
    maxWidth: 330,
    marginTop: theme.spacing.md,
    color: theme.colors.textSecondary,
    fontSize: theme.fontSizes.subtitle,
    lineHeight: theme.lineHeights.subtitle,
  },
  scannerPlaceholder: {
    marginTop: theme.spacing.xxl,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.card,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.xl,
  },
  scannerLabel: {
    color: theme.colors.accent,
    fontSize: theme.fontSizes.label,
    fontWeight: '800',
    letterSpacing: 1.6,
  },
  scannerMessage: {
    marginTop: theme.spacing.md,
    color: theme.colors.textSoft,
    fontSize: theme.fontSizes.body,
    lineHeight: theme.lineHeights.body,
  },
});