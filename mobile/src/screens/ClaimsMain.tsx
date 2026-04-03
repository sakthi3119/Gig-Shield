import React from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { OrganicBadge } from '../components/OrganicBadge';
import { OrganicButton } from '../components/OrganicButton';
import { OrganicCard } from '../components/OrganicCard';
import { GrainTexture } from '../components/GrainTexture';
import { OrganicBlob } from '../components/OrganicBlob';
import { AUTO_CLAIM_FLOW, AUTO_TRIGGER_RULES, MOCK_CLAIMS } from '../mockData';
import { ScreenProps } from '../types';
import { COLORS, SIZES, TYPOGRAPHY } from '../theme';

const ClaimsMain = ({ navigation }: ScreenProps<'Claims'>) => {
  const approvedCount = MOCK_CLAIMS.filter((claim) => claim.status === 'Approved').length;
  const manualCount = MOCK_CLAIMS.filter((claim) => claim.type === 'Manual').length;

  const renderItem = ({ item }: { item: (typeof MOCK_CLAIMS)[number] }) => (
    <View style={styles.itemWrapper}>
      <OrganicCard
        style={styles.claimItem}
        shapeVariant={item.type === 'Automated' ? 'blob2' : 'blob4'}
        shadow="soft"
      >
        <View style={styles.claimTopRow}>
          <View style={styles.mainInfo}>
            <Text style={styles.claimDate}>{item.date}</Text>
            <Text style={styles.claimArea}>{item.disruption}</Text>
            <Text style={styles.claimMeta}>{item.area}</Text>
          </View>
          <View style={styles.sideInfo}>
            <Text style={styles.claimAmount}>RS {item.amount}</Text>
            <OrganicBadge
              label={item.status}
              variant={item.status === 'Approved' ? 'success' : 'muted'}
            />
          </View>
        </View>
        <View style={styles.claimBadgeRow}>
          <OrganicBadge
            label={item.type}
            variant={item.type === 'Automated' ? 'success' : 'warning'}
          />
        </View>
        <Text style={styles.claimBody}>{item.detail}</Text>
        <Text style={styles.claimPayout}>{item.payout}</Text>
      </OrganicCard>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <GrainTexture opacity={0.1} />
      <FlatList
        data={MOCK_CLAIMS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <View>
            <View style={styles.header}>
              <View style={styles.yellowBlock}>
                <Text style={styles.title}>CLAIMS</Text>
              </View>
              <Text style={styles.subtitle}>Automated triggers and manual fallback in one workflow</Text>
            </View>

            <View style={styles.metricRow}>
              <OrganicCard style={styles.metricCard} shapeVariant="blob2" shadow="soft">
                <Text style={styles.metricLabel}>AUTO APPROVED</Text>
                <Text style={styles.metricValue}>{approvedCount}</Text>
              </OrganicCard>
              <OrganicCard style={styles.metricCard} shapeVariant="blob2" shadow="soft">
                <Text style={styles.metricLabel}>MANUAL QUEUE</Text>
                <Text style={styles.metricValue}>{manualCount}</Text>
              </OrganicCard>
            </View>

            <OrganicCard style={styles.flowCard} shapeVariant="blob2" shadow="soft">
              <Text style={styles.sectionTitle}>ZERO-TOUCH AUTO CLAIM FLOW</Text>
              {AUTO_CLAIM_FLOW.map((step, index) => (
                <View key={step} style={[styles.flowRow, index > 0 && styles.rowBorder]}>
                  <Text style={styles.flowIndex}>0{index + 1}</Text>
                  <Text style={styles.flowText}>{step}</Text>
                </View>
              ))}
            </OrganicCard>

            <OrganicCard style={styles.thresholdCard} shapeVariant="blob2" shadow="soft">
              <Text style={styles.sectionTitle}>AUTOMATED TRIGGER THRESHOLDS</Text>
              {AUTO_TRIGGER_RULES.map((rule, index) => (
                <View key={rule.id} style={[styles.thresholdRow, index > 0 && styles.rowBorder]}>
                  <View>
                    <Text style={styles.thresholdTitle}>{rule.label}</Text>
                    <Text style={styles.thresholdText}>THRESHOLD {rule.threshold}</Text>
                  </View>
                  <View style={styles.thresholdRight}>
                    <Text style={styles.thresholdCurrent}>{rule.current}</Text>
                    <OrganicBadge
                      label={rule.state}
                      variant={rule.variant === 'red' ? 'warning' : rule.variant === 'blue' ? 'success' : 'muted'}
                    />
                  </View>
                </View>
              ))}
            </OrganicCard>

            <View style={styles.actionBlock}>
              <OrganicButton
                title="File Manual Claim"
                onPress={() => navigation.navigate('ManualClaim')}
                variant="primary"
              />
              <View style={styles.actionSpacer} />
              <OrganicButton
                title="Open Wallet"
                onPress={() => navigation.navigate('Wallet')}
                variant="outline"
              />
            </View>

            <View style={styles.compositionHeader}>
              <OrganicBlob color="primary" size={30} opacity={0.8} shapeIndex={0} style={{ position: 'absolute' }} />
              <View style={styles.hLine} />
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  list: { padding: SIZES.padding, paddingBottom: 40 },
  header: { marginTop: 20, marginBottom: 24 },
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
    maxWidth: '85%',
    fontSize: 11,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '700',
    color: COLORS.foreground,
    opacity: 0.7,
    lineHeight: 18,
    textTransform: 'uppercase',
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
  flowCard: { marginBottom: 20 },
  thresholdCard: { marginBottom: 20 },
  sectionTitle: {
    fontSize: 12,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.foreground,
    letterSpacing: 1.5,
    marginBottom: 14,
  },
  flowRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
    paddingVertical: 12,
  },
  rowBorder: {
    borderTopWidth: 2,
    borderTopColor: COLORS.black,
  },
  flowIndex: {
    width: 28,
    fontSize: 13,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.primary,
  },
  flowText: {
    flex: 1,
    fontSize: 11,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '700',
    color: COLORS.foreground,
    lineHeight: 18,
  },
  thresholdRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 12,
  },
  thresholdTitle: {
    fontSize: 12,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.foreground,
    marginBottom: 4,
  },
  thresholdText: {
    fontSize: 10,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '700',
    color: COLORS.foreground,
    opacity: 0.65,
  },
  thresholdRight: {
    alignItems: 'flex-end',
    gap: 8,
  },
  thresholdCurrent: {
    fontSize: 10,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.foreground,
  },
  actionBlock: { marginBottom: 24 },
  actionSpacer: { height: 14 },
  compositionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  hLine: {
    flex: 1,
    height: 4,
    backgroundColor: COLORS.foreground,
    marginLeft: 16,
  },
  itemWrapper: {
    marginBottom: 20,
  },
  claimItem: {
    padding: 12,
  },
  claimTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  mainInfo: { flex: 1 },
  claimDate: {
    fontSize: 8,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: '#666',
    marginBottom: 4,
    letterSpacing: 1,
  },
  claimArea: {
    fontSize: 16,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.foreground,
    letterSpacing: -0.5,
    textTransform: 'uppercase',
  },
  claimMeta: {
    fontSize: 10,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.primary,
    marginTop: 6,
  },
  sideInfo: { alignItems: 'flex-end', gap: 8 },
  claimAmount: {
    fontSize: 18,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.foreground,
    letterSpacing: -0.5,
  },
  claimBadgeRow: {
    marginTop: 12,
    marginBottom: 10,
  },
  claimBody: {
    fontSize: 11,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '700',
    color: COLORS.foreground,
    lineHeight: 18,
    opacity: 0.78,
  },
  claimPayout: {
    marginTop: 10,
    fontSize: 10,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.secondary,
    letterSpacing: 1,
  },
});

export default ClaimsMain;
