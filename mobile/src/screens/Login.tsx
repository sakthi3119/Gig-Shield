import React from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { OrganicBadge } from '../components/OrganicBadge';
import { OrganicButton } from '../components/OrganicButton';
import { OrganicCard } from '../components/OrganicCard';
import { GrainTexture } from '../components/GrainTexture';
import { OrganicBlob } from '../components/OrganicBlob';
import { MOCK_USER, REGISTRATION_FIELDS, REGISTRATION_STEPS } from '../mockData';
import { ScreenProps } from '../types';
import { COLORS, SIZES, TYPOGRAPHY, SHADOWS } from '../theme';

const Login = ({ navigation }: ScreenProps<'Login'>) => {
  return (
    <SafeAreaView style={styles.container}>
      <GrainTexture opacity={0.04} />

      {/* Decorative organic blobs */}
      <OrganicBlob color="primary" size={180} opacity={0.12} shapeIndex={1} style={styles.blob1} />
      <OrganicBlob color="secondary" size={140} opacity={0.1} shapeIndex={3} style={styles.blob2} />
      <OrganicBlob color="accent" size={100} opacity={0.08} shapeIndex={5} style={styles.blob3} />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

          <View style={styles.heroContainer}>
            <Text style={styles.welcomeText}>Welcome to</Text>
            <Text style={styles.hugeTitle}>GigShield</Text>
            <Text style={styles.subtitle}>Protection for gig workers, powered by nature</Text>

            <View style={styles.divider} />

            <Text style={styles.manifesto}>
              Register as a gig worker, verify your profile, and activate your protection in one seamless flow.
            </Text>
          </View>

          <View style={styles.stepRow}>
            {REGISTRATION_STEPS.map((step, idx) => (
              <OrganicCard
                key={step.id}
                style={styles.stepCard}
                shapeVariant="rounded"
                variant="muted"
                shadow="soft"
              >
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{idx + 1}</Text>
                </View>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepBody}>{step.detail}</Text>
              </OrganicCard>
            ))}
          </View>

          <OrganicCard
            shapeVariant="blob2"
            style={styles.profileCard}
            shadow="medium"
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Registration Details</Text>
              <OrganicBadge label="Verified" variant="success" size="small" />
            </View>

            {REGISTRATION_FIELDS.map((field, index) => (
              <View key={field.label} style={[styles.fieldRow, index > 0 && styles.rowBorder]}>
                <Text style={styles.fieldLabel}>{field.label}</Text>
                <Text style={styles.fieldValue}>{field.value}</Text>
              </View>
            ))}
          </OrganicCard>

          <OrganicCard
            shapeVariant="blob4"
            style={styles.activationCard}
            variant="accent"
            shadow="float"
          >
            <Text style={styles.cardTitle}>Coverage Ready</Text>
            <Text style={styles.activationCopy}>
              Our AI calculates your weekly premium based on rainfall patterns, flood history,
              air quality, traffic conditions, and recent disruption data for {MOCK_USER.area}.
            </Text>
            <View style={styles.inlineStats}>
              <View style={styles.inlineStat}>
                <Text style={styles.inlineLabel}>Weekly Premium</Text>
                <Text style={styles.inlineValue}>₹{MOCK_USER.premium}</Text>
              </View>
              <View style={[styles.inlineStat, styles.inlineBorder]}>
                <Text style={styles.inlineLabel}>Coverage Amount</Text>
                <Text style={styles.inlineValue}>₹{MOCK_USER.coverage}</Text>
              </View>
            </View>
          </OrganicCard>

          <View style={styles.buttonRow}>
            <OrganicButton
              title="Activate Coverage"
              onPress={() => navigation.navigate('Dashboard')}
              variant="primary"
              size="large"
              style={styles.button}
            />
          </View>

          <View style={styles.secondaryButtonRow}>
            <OrganicButton
              title="View Policy Details"
              onPress={() => navigation.navigate('Policy')}
              variant="outline"
              size="medium"
              style={styles.secondaryButton}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  flex: { flex: 1 },
  scroll: { padding: SIZES.padding, paddingBottom: 40 },

  // Background blobs
  blob1: { position: 'absolute', top: -60, right: -40 },
  blob2: { position: 'absolute', top: 300, left: -40 },
  blob3: { position: 'absolute', bottom: 200, right: -30 },

  // Hero section
  heroContainer: {
    marginTop: 40,
    marginBottom: 36,
  },
  welcomeText: {
    fontSize: SIZES.fontMedium,
    fontFamily: TYPOGRAPHY.fontFamily,
    color: COLORS.mutedForeground,
    marginBottom: 4,
  },
  hugeTitle: {
    fontSize: SIZES.fontHuge,
    fontFamily: TYPOGRAPHY.fontFamilyHeading,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: SIZES.fontMedium,
    fontFamily: TYPOGRAPHY.fontFamily,
    color: COLORS.foreground,
    marginBottom: 20,
  },
  divider: {
    height: 2,
    backgroundColor: COLORS.primary,
    width: 60,
    borderRadius: 2,
    marginVertical: 20,
    opacity: 0.4,
  },
  manifesto: {
    fontSize: SIZES.fontSmall,
    fontFamily: TYPOGRAPHY.fontFamily,
    color: COLORS.mutedForeground,
    lineHeight: 22,
    maxWidth: '90%',
  },

  // Steps
  stepRow: {
    gap: 16,
    marginBottom: 28,
  },
  stepCard: {
    position: 'relative',
    paddingTop: 20,
    paddingBottom: 16,
  },
  stepNumber: {
    position: 'absolute',
    top: -12,
    left: 290,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.soft,
  },
  stepNumberText: {
    fontSize: SIZES.fontLarge,
    fontFamily: TYPOGRAPHY.fontFamilyBold,
    color: COLORS.primaryForeground,
    fontWeight: '700',
  },
  stepTitle: {
    fontSize: SIZES.fontMedium,
    fontFamily: TYPOGRAPHY.fontFamilyBold,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 6,
  },
  stepBody: {
    fontSize: SIZES.fontSmall,
    fontFamily: TYPOGRAPHY.fontFamily,
    color: COLORS.foreground,
    lineHeight: 20,
  },

  // Cards
  profileCard: {
    marginBottom: 24,
  },
  activationCard: {
    marginBottom: 28,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: SIZES.fontLarge,
    fontFamily: TYPOGRAPHY.fontFamilyBold,
    fontWeight: '700',
    color: COLORS.foreground,
  },

  // Fields
  fieldRow: {
    paddingVertical: 12,
  },
  rowBorder: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  fieldLabel: {
    fontSize: SIZES.fontTiny,
    fontFamily: TYPOGRAPHY.fontFamilyBold,
    fontWeight: '700',
    color: COLORS.mutedForeground,
    marginBottom: 4,
  },
  fieldValue: {
    fontSize: SIZES.fontMedium,
    fontFamily: TYPOGRAPHY.fontFamily,
    color: COLORS.foreground,
  },

  // Activation copy
  activationCopy: {
    fontSize: SIZES.fontSmall,
    fontFamily: TYPOGRAPHY.fontFamily,
    color: COLORS.foreground,
    lineHeight: 20,
    marginBottom: 20,
    opacity: 0.85,
  },
  inlineStats: {
    flexDirection: 'row',
    borderWidth: SIZES.border,
    borderColor: COLORS.border,
    backgroundColor: '#FFFFFF',
    borderRadius: SIZES.radiusMedium,
    overflow: 'hidden',
  },
  inlineStat: {
    flex: 1,
    padding: 16,
  },
  inlineBorder: {
    borderLeftWidth: SIZES.border,
    borderLeftColor: COLORS.border,
  },
  inlineLabel: {
    fontSize: SIZES.fontTiny,
    fontFamily: TYPOGRAPHY.fontFamilyBold,
    fontWeight: '700',
    color: COLORS.mutedForeground,
    marginBottom: 4,
  },
  inlineValue: {
    fontSize: SIZES.fontTitle,
    fontFamily: TYPOGRAPHY.fontFamilyBold,
    fontWeight: '700',
    color: COLORS.primary,
  },

  // Buttons
  buttonRow: {
    marginBottom: 12,
  },
  button: { width: '100%' },
  secondaryButtonRow: {
    alignItems: 'center',
  },
  secondaryButton: { width: '100%' },
});

export default Login;
