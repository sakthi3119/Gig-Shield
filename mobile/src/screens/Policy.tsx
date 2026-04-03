import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { OrganicBadge } from '../components/OrganicBadge';
import { OrganicButton } from '../components/OrganicButton';
import { OrganicCard } from '../components/OrganicCard';
import { GrainTexture } from '../components/GrainTexture';
import { OrganicBlob } from '../components/OrganicBlob';
import { AUTO_TRIGGER_RULES, MOCK_POLICY, MOCK_USER } from '../mockData';
import { ScreenProps } from '../types';
import { COLORS, SIZES, TYPOGRAPHY } from '../theme';
import Icon from 'react-native-vector-icons/Ionicons';

const Policy = ({ navigation }: ScreenProps<'Policy'>) => {
  return (
    <SafeAreaView style={styles.container}>
      <GrainTexture opacity={0.07} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.yellowBlock}>
            <Text style={styles.title}>POLICY</Text>
          </View>
          <Text style={styles.subtitle}>Insurance policy management and protection controls</Text>
        </View>

        <View style={[styles.heroCard]}>
          <OrganicBlob color="primary" size={72} opacity={0.35} shapeIndex={3} style={styles.heroCircle} />
          <Text style={styles.heroLabel}>ACTIVE WEEKLY COVER</Text>
          <View style={styles.heroTopRow}>
            <Text style={styles.heroTitle}>{MOCK_POLICY.name}</Text>
            <OrganicBadge label={MOCK_POLICY.status} variant="success" />
          </View>
          <Text style={styles.heroMeta}>POLICY ID {MOCK_USER.policyId}</Text>
          <Text style={styles.heroMeta}>AUTO RENEW {MOCK_POLICY.autoRenew}</Text>
        </View>

        <View style={styles.metricRow}>
          <OrganicCard style={styles.metricCard} shapeVariant="blob2" shadow="soft">
            <Text style={styles.metricLabel}>WEEKLY PREMIUM</Text>
            <Text style={styles.metricValue}>Rs {MOCK_USER.premium}</Text>
          </OrganicCard>
          <OrganicCard style={styles.metricCard} shapeVariant="blob2" shadow="soft">
            <Text style={styles.metricLabel}>MAX COVER</Text>
            <Text style={styles.metricValue}>{MOCK_POLICY.maxPayout}</Text>
          </OrganicCard>
        </View>

        <OrganicCard style={styles.sectionCard} shapeVariant="blob2" shadow="soft">
          <Text style={styles.sectionTitle}>POLICY DETAILS</Text>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Coverage window</Text>
            <Text style={styles.detailValue}>{MOCK_POLICY.coverageWindow}</Text>
          </View>
          <View style={[styles.detailRow, styles.rowBorder]}>
            <Text style={styles.detailLabel}>Renewal cycle</Text>
            <Text style={styles.detailValue}>{MOCK_POLICY.renewal}</Text>
          </View>
          <View style={[styles.detailRow, styles.rowBorder]}>
            <Text style={styles.detailLabel}>Payout method</Text>
            <Text style={styles.detailValue}>{MOCK_POLICY.payoutMethod}</Text>
          </View>
          <View style={[styles.detailRow, styles.rowBorder]}>
            <Text style={styles.detailLabel}>Nominee</Text>
            <Text style={styles.detailValue}>{MOCK_POLICY.nominee}</Text>
          </View>
        </OrganicCard>

        <OrganicCard style={styles.sectionCard} shapeVariant="blob2" shadow="soft">
          <Text style={styles.sectionTitle}>COVERED ZONES</Text>
          <View style={styles.zoneWrap}>
            {MOCK_POLICY.zones.map((zone) => (
              <View key={zone} style={styles.zoneChip}>
                <Text style={styles.zoneText}>{zone}</Text>
              </View>
            ))}
          </View>
        </OrganicCard>

        <OrganicCard style={styles.sectionCard} shapeVariant="blob2" shadow="soft">
          <Text style={styles.sectionTitle}>AUTO CLAIM TRIGGERS</Text>
          {AUTO_TRIGGER_RULES.map((rule, index) => (
            <View key={rule.id} style={[styles.triggerRow, index > 0 && styles.rowBorder]}>
              <View style={styles.triggerCopy}>
                <Text style={styles.triggerTitle}>{rule.label}</Text>
                <Text style={styles.triggerSub}>THRESHOLD {rule.threshold}</Text>
              </View>
              <View style={styles.triggerSide}>
                <Text style={styles.triggerCurrent}>{rule.current}</Text>
                <OrganicBadge label={rule.state} variant={rule.variant === 'red' ? 'warning' : rule.variant === 'blue' ? 'success' : 'muted'} />
              </View>
            </View>
          ))}
        </OrganicCard>

        <OrganicCard style={styles.sectionCard} shapeVariant="blob2" shadow="soft">
          <Text style={styles.sectionTitle}>BENEFITS AND DOCS</Text>
          {MOCK_POLICY.benefits.map((benefit) => (
            <Text key={benefit} style={styles.listItem}>
              {'- '}
              {benefit}
            </Text>
          ))}
          <View style={styles.inlineDivider} />
          {MOCK_POLICY.documents.map((doc) => (
            <Text key={doc} style={styles.listItem}>
              {'- '}
              {doc}
            </Text>
          ))}
        </OrganicCard>

        <View style={styles.buttonRow}>
          <OrganicButton
            title="Open Claims"
            onPress={() => navigation.navigate('Claims')}
            variant="secondary"
            style={styles.button}
          />
          <OrganicButton
            title="View Wallet"
            onPress={() => navigation.navigate('Wallet')}
            variant="outline"
            style={styles.button}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SIZES.padding, paddingBottom: 40 },
  header: { marginTop: 20, marginBottom: 28 },
  yellowBlock: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: 'flex-start',
    borderWidth: 4,
    borderColor: COLORS.black,
  },
  title: {
    fontSize: SIZES.fontDisplay,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    letterSpacing: -2,
    color: COLORS.foreground,
  },
  subtitle: {
    marginTop: 10,
    maxWidth: '80%',
    fontSize: 11,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '700',
    color: COLORS.foreground,
    opacity: 0.7,
    lineHeight: 18,
    textTransform: 'uppercase',
  },
  heroCard: {
    backgroundColor: COLORS.white,
    borderWidth: 4,
    borderColor: COLORS.black,
    padding: 20,
    marginBottom: 20,
    overflow: 'hidden',
  },
  heroCircle: {
    position: 'absolute',
    top: -18,
    right: -18,
    opacity: 0.25,
  },
  heroLabel: {
    fontSize: 10,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.primary,
    letterSpacing: 2,
    marginBottom: 10,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 10,
  },
  heroTitle: {
    flex: 1,
    fontSize: 24,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.foreground,
    letterSpacing: -1,
  },
  heroMeta: {
    fontSize: 11,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '700',
    color: COLORS.foreground,
    opacity: 0.7,
    marginTop: 4,
  },
  metricRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 20,
  },
  metricCard: { flex: 1 },
  metricLabel: {
    fontSize: 8,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: '#666',
    letterSpacing: 1.2,
    marginBottom: 6,
  },
  metricValue: {
    fontSize: 22,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.foreground,
    letterSpacing: -1,
  },
  sectionCard: { marginBottom: 20 },
  sectionTitle: {
    fontSize: 12,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.foreground,
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  detailRow: {
    paddingVertical: 12,
  },
  rowBorder: {
    borderTopWidth: 2,
    borderTopColor: COLORS.black,
  },
  detailLabel: {
    fontSize: 9,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: '#666',
    letterSpacing: 1,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 14,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.foreground,
  },
  zoneWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  zoneChip: {
    borderWidth: 2,
    borderColor: COLORS.black,
    backgroundColor: COLORS.muted,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  zoneText: {
    fontSize: 10,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.foreground,
    letterSpacing: 1,
  },
  triggerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  triggerCopy: { flex: 1 },
  triggerTitle: {
    fontSize: 13,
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
    opacity: 0.6,
  },
  triggerSide: {
    alignItems: 'flex-end',
    gap: 8,
  },
  triggerCurrent: {
    fontSize: 11,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.foreground,
  },
  listItem: {
    fontSize: 12,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '700',
    color: COLORS.foreground,
    lineHeight: 20,
    opacity: 0.85,
  },
  inlineDivider: {
    height: 2,
    backgroundColor: COLORS.black,
    marginVertical: 14,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 14,
  },
  button: { flex: 1 },
});

export default Policy;
