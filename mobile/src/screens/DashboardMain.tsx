import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { OrganicBadge } from '../components/OrganicBadge';
import { OrganicButton } from '../components/OrganicButton';
import { OrganicCard } from '../components/OrganicCard';
import { GrainTexture } from '../components/GrainTexture';
import { OrganicBlob } from '../components/OrganicBlob';
import { AUTO_TRIGGER_RULES, MOCK_USER, PREMIUM_FACTORS } from '../mockData';
import { ScreenProps } from '../types';
import { COLORS, SIZES, TYPOGRAPHY } from '../theme';

const DashboardMain = ({ navigation }: ScreenProps<'Dashboard'>) => {
  return (
    <SafeAreaView style={styles.container}>
      <GrainTexture opacity={0.03} />
      <OrganicBlob color="primary" size={180} opacity={0.08} shapeIndex={1} style={{ position: 'absolute', top: -60, right: -50 }} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Your Insurance</Text>
            <Text style={styles.title}>Dashboard</Text>
          </View>
          <TouchableOpacity style={styles.headerRight} onPress={() => navigation.navigate('Notifications')}>
            <Icon name="notifications-outline" size={26} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        <OrganicCard shapeVariant="blob1" style={styles.heroCard} shadow="float">
          <OrganicBlob color="primary" size={120} opacity={0.08} shapeIndex={5} style={styles.heroCircle} />
          <View style={styles.heroHeader}>
            <View style={styles.heroTextContent}>
              <Text style={styles.heroLabel}>Dynamic Premium Calculation</Text>
              <Text style={styles.heroTitle}>₹{MOCK_USER.premium} / Week</Text>
              <Text style={styles.heroCopy}>
                Base price ₹{MOCK_USER.basePremium} adjusted by hyper-local risk signals for {MOCK_USER.operatingZone}.
              </Text>
            </View>
            <OrganicBadge label={MOCK_USER.riskLevel} variant="warning" size="medium" />
          </View>
          <View style={styles.memberInfo}>
            <Text style={styles.memberLabel}>Member</Text>
            <Text style={styles.memberName}>{MOCK_USER.name}</Text>
          </View>
        </OrganicCard>

        <View style={styles.statsRow}>
          <OrganicCard style={styles.statCard} shapeVariant="blob2" shadow="soft">
            <Text style={styles.statLabel}>COVER LIMIT</Text>
            <Text style={styles.statValue}>RS {MOCK_USER.coverage}</Text>
          </OrganicCard>
          <OrganicCard style={styles.statCard} shapeVariant="blob2" shadow="soft">
            <Text style={styles.statLabel}>RISK SCORE</Text>
            <Text style={styles.statValue}>{MOCK_USER.riskScore}</Text>
          </OrganicCard>
          <OrganicCard style={styles.statCard} shapeVariant="blob2" shadow="soft">
            <Text style={styles.statLabel}>PAYOUT SPEED</Text>
            <Text style={styles.statValue}>{MOCK_USER.payoutSpeed}</Text>
          </OrganicCard>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionDigit}>AI Price Engine</Text>
          <View style={styles.hLine} />
        </View>

        <OrganicCard shapeVariant="blob4" style={styles.factorTable} shadow="medium">
          {PREMIUM_FACTORS.map((factor, index) => (
            <View key={factor.id} style={[styles.factorRow, index > 0 && styles.rowBorder]}>
              <View style={styles.factorCopy}>
                <Text style={styles.factorTitle}>{factor.label}</Text>
                <Text style={styles.factorReading}>{factor.reading}</Text>
                <Text style={styles.factorExplanation}>{factor.explanation}</Text>
              </View>
              <OrganicBadge
                label={factor.impact}
                variant={factor.variant === 'red' ? 'warning' : factor.variant === 'blue' ? 'success' : 'muted'}
              />
            </View>
          ))}
        </OrganicCard>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionDigit}>Live Triggers</Text>
          <View style={styles.hLine} />
        </View>

        <OrganicCard style={styles.triggerCard} shapeVariant="blob2" shadow="soft">
          {AUTO_TRIGGER_RULES.map((rule, index) => (
            <View key={rule.id} style={[styles.triggerRow, index > 0 && styles.triggerBorder]}>
              <View>
                <Text style={styles.triggerTitle}>{rule.label}</Text>
                <Text style={styles.triggerSub}>THRESHOLD {rule.threshold}</Text>
              </View>
              <View style={styles.triggerRight}>
                <Text style={styles.triggerCurrent}>{rule.current}</Text>
                <OrganicBadge label={rule.state} variant={rule.variant === 'red' ? 'warning' : rule.variant === 'blue' ? 'success' : 'muted'} />
              </View>
            </View>
          ))}
        </OrganicCard>

        <View style={styles.navModule}>
          <View style={styles.navGrid}>
            <OrganicButton
              title="Policy"
              onPress={() => navigation.navigate('Policy')}
              variant="secondary"
              style={styles.navBtn}
            />
            <OrganicButton
              title="Claims"
              onPress={() => navigation.navigate('Claims')}
              variant="secondary"
              style={styles.navBtn}
            />
          </View>
          <View style={styles.navSpacer} />
          <View style={styles.navGrid}>
            <OrganicButton
              title="Wallet"
              onPress={() => navigation.navigate('Wallet')}
              variant="secondary"
              style={styles.navBtn}
            />
            <OrganicButton
              title="AI Assist"
              onPress={() => navigation.navigate('Chatbot')}
              variant="outline"
              style={styles.navBtn}
            />
          </View>
          <View style={styles.navSpacer} />
          <OrganicButton
            title="File Manual Claim"
            onPress={() => navigation.navigate('ManualClaim')}
            variant="primary"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SIZES.padding, paddingBottom: 60 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 28,
    marginTop: 20,
  },
  greeting: {
    fontSize: SIZES.fontSmall,
    fontFamily: TYPOGRAPHY.fontFamily,
    color: COLORS.mutedForeground,
    marginBottom: 4,
  },
  title: {
    fontSize: SIZES.fontDisplay,
    fontFamily: TYPOGRAPHY.fontFamilyBold,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: COLORS.foreground,
  },
  headerRight: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCard: {
    marginBottom: 22,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: COLORS.white,
    padding: 0,
    borderWidth: 0,
    borderColor: 'transparent',
  },
  heroCircle: {
    position: 'absolute',
    right: -30,
    top: -30,
    opacity: 0.1,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  heroTextContent: {
    flex: 1,
  },
  heroLabel: {
    fontSize: 12,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '500',
    color: COLORS.mutedForeground,
    marginBottom: 2,
    letterSpacing: 0.3,
  },
  heroTitle: {
    fontSize: 32,
    fontFamily: TYPOGRAPHY.fontFamilyBold,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  heroCopy: {
    fontSize: 11,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '400',
    color: COLORS.mutedForeground,
    lineHeight: 16,
    opacity: 0.85,
  },
  memberInfo: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 10,
    marginTop: 0,
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  memberLabel: {
    fontSize: 10,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '500',
    color: COLORS.mutedForeground,
    marginBottom: 2,
    letterSpacing: 0.5,
  },
  memberName: {
    fontSize: 16,
    fontFamily: TYPOGRAPHY.fontFamilyBold,
    fontWeight: '700',
    color: COLORS.primary,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
  },
  statLabel: {
    fontSize: 8,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: '#666',
    marginBottom: 4,
    letterSpacing: 1,
  },
  statValue: {
    fontSize: 18,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    letterSpacing: -1,
    color: COLORS.foreground,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionDigit: {
    fontSize: SIZES.fontLarge,
    fontFamily: TYPOGRAPHY.fontFamilyBold,
    fontWeight: '700',
    color: COLORS.foreground,
    marginRight: 12,
  },
  hLine: {
    flex: 1,
    height: 2,
    backgroundColor: COLORS.primary,
    opacity: 0.3,
    borderRadius: 2,
  },
  factorTable: {
    marginBottom: 28,
  },
  factorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 14,
  },
  rowBorder: {
    borderTopWidth: 1,
    borderColor: COLORS.border,
    marginTop: 2,
  },
  factorCopy: {
    flex: 1,
  },
  factorTitle: {
    fontSize: 13,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.foreground,
    marginBottom: 4,
  },
  factorReading: {
    fontSize: 10,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.primary,
    letterSpacing: 1,
    marginBottom: 6,
  },
  factorExplanation: {
    fontSize: 10,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '700',
    color: COLORS.foreground,
    opacity: 0.7,
    lineHeight: 16,
  },
  triggerCard: {
    marginBottom: 30,
  },
  triggerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 12,
  },
  triggerBorder: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginTop: 2,
  },
  triggerTitle: {
    fontSize: 12,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.foreground,
    marginBottom: 4,
  },
  triggerSub: {
    fontSize: 10,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '700',
    color: COLORS.foreground,
    opacity: 0.65,
  },
  triggerRight: {
    alignItems: 'flex-end',
    gap: 8,
  },
  triggerCurrent: {
    fontSize: 10,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.foreground,
  },
  navModule: { marginBottom: 20 },
  navGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  navBtn: { flex: 1 },
  navSpacer: {
    height: 16,
  },
});

export default DashboardMain;
