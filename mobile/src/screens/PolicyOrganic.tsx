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
      <GrainTexture opacity={0.03} />
      <OrganicBlob color="primary" size={150} opacity={0.08} shapeIndex={2} style={styles.blob1} />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <OrganicCard shapeVariant="blob1" style={styles.heroCard} shadow="float">
          <OrganicBlob color="accent" size={100} opacity={0.12} shapeIndex={5} style={styles.heroBlob} />
          <View style={styles.heroHeader}>
            <View>
              <Text style={styles.heroLabel}>Your Active Coverage</Text>
              <Text style={styles.heroTitle}>{MOCK_POLICY.name}</Text>
            </View>
            <OrganicBadge label={MOCK_POLICY.status} variant="success" size="medium" />
          </View>
          <Text style={styles.heroMeta}>Policy ID: {MOCK_USER.policyId}</Text>
          <Text style={styles.heroMeta}>Auto Renewal: {MOCK_POLICY.autoRenew}</Text>
        </OrganicCard>

        <View style={styles.metricRow}>
          <OrganicCard style={styles.metricCard} shapeVariant="blob3" variant="muted" shadow="soft">
            <Icon name="cash-outline" size={20} color={COLORS.primary} style={styles.metricIcon} />
            <Text style={styles.metricLabel}>Weekly Premium</Text>
            <Text style={styles.metricValue}>₹{MOCK_USER.premium}</Text>
          </OrganicCard>
          <OrganicCard style={styles.metricCard} shapeVariant="blob5" variant="accent" shadow="soft">
            <Icon name="shield-checkmark-outline" size={20} color={COLORS.secondary} style={styles.metricIcon} />
            <Text style={styles.metricLabel}>Maximum Cover</Text>
            <Text style={styles.metricValue}>{MOCK_POLICY.maxPayout}</Text>
          </OrganicCard>
        </View>

        <Text style={styles.sectionTitle}>Policy Details</Text>
        <OrganicCard style={styles.sectionCard} shapeVariant="blob2" shadow="medium">
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Coverage Window</Text>
            <Text style={styles.detailValue}>{MOCK_POLICY.coverageWindow}</Text>
          </View>
          <View style={[styles.detailRow, styles.rowBorder]}>
            <Text style={styles.detailLabel}>Renewal Cycle</Text>
            <Text style={styles.detailValue}>{MOCK_POLICY.renewal}</Text>
          </View>
          <View style={[styles.detailRow, styles.rowBorder]}>
            <Text style={styles.detailLabel}>Payout Method</Text>
            <Text style={styles.detailValue}>{MOCK_POLICY.payoutMethod}</Text>
          </View>
          <View style={[styles.detailRow, styles.rowBorder]}>
            <Text style={styles.detailLabel}>Nominee</Text>
            <Text style={styles.detailValue}>{MOCK_POLICY.nominee}</Text>
          </View>
        </OrganicCard>

        <Text style={styles.sectionTitle}>Covered Zones</Text>
        <OrganicCard style={styles.sectionCard} shapeVariant="blob4" shadow="soft">
          <View style={styles.zoneWrap}>
            {MOCK_POLICY.zones.map((zone) => (
              <View key={zone} style={styles.zoneChip}>
                <Text style={styles.zoneText}>{zone}</Text>
              </View>
            ))}
          </View>
        </OrganicCard>

        <Text style={styles.sectionTitle}>Automatic Claim Triggers</Text>
        <OrganicCard style={styles.sectionCard} shapeVariant="blob6" shadow="medium">
          {AUTO_TRIGGER_RULES.map((rule, index) => (
            <View key={rule.id} style={[styles.triggerRow, index > 0 && styles.rowBorder]}>
              <View style={styles.triggerCopy}>
                <Text style={styles.triggerTitle}>{rule.label}</Text>
                <Text style={styles.triggerSub}>Threshold: {rule.threshold}</Text>
              </View>
              <View style={styles.triggerSide}>
                <Text style={styles.triggerCurrent}>{rule.current}</Text>
                <OrganicBadge
                  label={rule.state}
                  variant={rule.variant === 'red' ? 'warning' : rule.variant === 'blue' ? 'success' : 'muted'}
                  size="small"
                />
              </View>
            </View>
          ))}
        </OrganicCard>

        <Text style={styles.sectionTitle}>Benefits & Documents</Text>
        <OrganicCard style={styles.sectionCard} shapeVariant="blob3" variant="accent" shadow="soft">
          {MOCK_POLICY.benefits.map((benefit) => (
            <View key={benefit} style={styles.listItemRow}>
              <View style={styles.listDot} />
              <Text style={styles.listItem}>{benefit}</Text>
            </View>
          ))}
          <View style={styles.inlineDivider} />
          {MOCK_POLICY.documents.map((doc) => (
            <View key={doc} style={styles.listItemRow}>
              <Icon name="document-text-outline" size={14} color={COLORS.mutedForeground} />
              <Text style={styles.listItem}>{doc}</Text>
            </View>
          ))}
        </OrganicCard>

        <View style={styles.buttonRow}>
          <OrganicButton
            title="View Claims"
            onPress={() => navigation.navigate('Claims')}
            variant="secondary"
            size="medium"
            style={styles.button}
          />
          <OrganicButton
            title="My Wallet"
            onPress={() => navigation.navigate('Wallet')}
            variant="outline"
            size="medium"
            style={styles.button}
          />
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SIZES.padding },
  blob1: { position: 'absolute', bottom: 150, right: -60 },

  heroCard: { marginBottom: 24, position: 'relative', overflow: 'hidden' },
  heroBlob: { position: 'absolute', top: -30, right: -30 },
  heroHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  heroLabel: { fontSize: SIZES.fontSmall, fontFamily: TYPOGRAPHY.fontFamily, color: COLORS.mutedForeground, marginBottom: 4 },
  heroTitle: { fontSize: SIZES.fontTitle, fontFamily: TYPOGRAPHY.fontFamilyBold, fontWeight: '700', color: COLORS.foreground },
  heroMeta: { fontSize: SIZES.fontSmall, fontFamily: TYPOGRAPHY.fontFamily, color: COLORS.mutedForeground, marginTop: 4 },

  metricRow: { flexDirection: 'row', gap: 16, marginBottom: 28 },
  metricCard: { flex: 1, position: 'relative' },
  metricIcon: { marginBottom: 8, opacity: 0.5 },
  metricLabel: { fontSize: SIZES.fontTiny, fontFamily: TYPOGRAPHY.fontFamilyBold, fontWeight: '700', color: COLORS.mutedForeground, marginBottom: 4 },
  metricValue: { fontSize: SIZES.fontLarge, fontFamily: TYPOGRAPHY.fontFamilyBold, fontWeight: '700', color: COLORS.foreground },

  sectionTitle: { fontSize: SIZES.fontLarge, fontFamily: TYPOGRAPHY.fontFamilyBold, fontWeight: '700', color: COLORS.foreground, marginBottom: 12 },
  sectionCard: { marginBottom: 24 },

  detailRow: { paddingVertical: 10 },
  rowBorder: { borderTopWidth: 1, borderTopColor: COLORS.border, marginTop: 2 },
  detailLabel: { fontSize: SIZES.fontTiny, fontFamily: TYPOGRAPHY.fontFamilyBold, fontWeight: '700', color: COLORS.mutedForeground, marginBottom: 4 },
  detailValue: { fontSize: SIZES.fontMedium, fontFamily: TYPOGRAPHY.fontFamily, color: COLORS.foreground },

  zoneWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  zoneChip: { backgroundColor: COLORS.muted, borderRadius: SIZES.radiusMedium, paddingHorizontal: 14, paddingVertical: 8 },
  zoneText: { fontSize: SIZES.fontSmall, fontFamily: TYPOGRAPHY.fontFamily, color: COLORS.foreground },

  triggerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12, paddingVertical: 12 },
  triggerCopy: { flex: 1 },
  triggerTitle: { fontSize: SIZES.fontMedium, fontFamily: TYPOGRAPHY.fontFamilyBold, fontWeight: '700', color: COLORS.foreground, marginBottom: 2 },
  triggerSub: { fontSize: SIZES.fontTiny, fontFamily: TYPOGRAPHY.fontFamily, color: COLORS.mutedForeground },
  triggerSide: { alignItems: 'flex-end', gap: 6 },
  triggerCurrent: { fontSize: SIZES.fontSmall, fontFamily: TYPOGRAPHY.fontFamily, color: COLORS.foreground },

  listItemRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 8 },
  listDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.primary, marginTop: 6 },
  listItem: { flex: 1, fontSize: SIZES.fontSmall, fontFamily: TYPOGRAPHY.fontFamily, color: COLORS.foreground, lineHeight: 20 },
  inlineDivider: { height: 1, backgroundColor: COLORS.border, marginVertical: 16, opacity: 0.5 },

  buttonRow: { flexDirection: 'row', gap: 14, marginTop: 8 },
  button: { flex: 1 },
});

export default Policy;
