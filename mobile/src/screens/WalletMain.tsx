import React from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { OrganicBadge } from '../components/OrganicBadge';
import { OrganicButton } from '../components/OrganicButton';
import { OrganicCard } from '../components/OrganicCard';
import { GrainTexture } from '../components/GrainTexture';
import { OrganicBlob } from '../components/OrganicBlob';
import { MOCK_CLAIMS, MOCK_USER } from '../mockData';
import { COLORS, SIZES, TYPOGRAPHY } from '../theme';

const approvedClaims = MOCK_CLAIMS.filter((claim) => claim.status === 'Approved');

const WalletMain = () => {
  const totalPayout = approvedClaims.reduce((sum, claim) => sum + claim.amount, 0);

  const renderTransaction = ({ item }: { item: (typeof approvedClaims)[number] }) => (
    <View style={styles.txWrapper}>
      <OrganicCard style={styles.txItem} shapeVariant="blob2" shadow="soft">
        <View style={styles.txRow}>
          <View style={styles.txMain}>
            <Text style={styles.txDate}>{item.date}</Text>
            <Text style={styles.txType}>{item.disruption} PAYOUT</Text>
          </View>
          <View style={styles.txSide}>
            <Text style={styles.txAmount}>+RS {item.amount}</Text>
            <OrganicBadge label="Paid" variant="success" />
          </View>
        </View>
      </OrganicCard>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <GrainTexture opacity={0.1} />
      <View style={styles.header}>
        <View style={styles.yellowHeaderBlock}>
          <Text style={styles.title}>WALLET</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.balanceSection}>
          <Text style={styles.label}>AVAILABLE BALANCE</Text>
          <Text style={styles.balanceAmount}>RS {MOCK_USER.walletBalance}</Text>
          <OrganicBlob color="primary" size={40} opacity={0.8} shapeIndex={0} style={styles.decoTriangle} />
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>TOTAL PAYOUTS</Text>
            <Text style={styles.statValue}>RS {totalPayout}</Text>
          </View>
          <View style={[styles.statBox, styles.vBorder]}>
            <Text style={styles.statLabel}>AUTO CLAIMS</Text>
            <Text style={styles.statValue}>{approvedClaims.length}</Text>
          </View>
          <View style={[styles.statBox, styles.vBorder]}>
            <Text style={styles.statLabel}>WEEKLY PREMIUM</Text>
            <Text style={styles.statValue}>RS {MOCK_USER.premium}</Text>
          </View>
        </View>

        <View style={styles.actionsRow}>
          <OrganicButton title="Withdraw" onPress={() => {}} variant="secondary" style={styles.actionBtn} />
          <OrganicButton title="Link Bank" onPress={() => {}} variant="outline" style={styles.actionBtn} />
        </View>

        <View style={styles.sectionDivider}>
          <Text style={styles.sectionDigit}>RECENT PAYOUTS</Text>
          <View style={styles.hLine} />
        </View>

        <FlatList
          data={approvedClaims}
          keyExtractor={(item) => item.id}
          renderItem={renderTransaction}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: SIZES.padding, marginTop: 20 },
  sectionDigit: {
    fontSize: 10,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.primary,
    letterSpacing: 2,
    marginBottom: 8,
  },
  yellowHeaderBlock: {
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
  content: { flex: 1, paddingHorizontal: SIZES.padding },
  balanceSection: {
    backgroundColor: COLORS.white,
    padding: 24,
    borderWidth: 4,
    borderColor: COLORS.black,
    marginBottom: 24,
    position: 'relative',
    overflow: 'hidden',
  },
  decoTriangle: {
    position: 'absolute',
    right: -10,
    bottom: -10,
    opacity: 0.8,
  },
  label: {
    fontSize: 10,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.foreground,
    opacity: 0.5,
    letterSpacing: 2,
  },
  balanceAmount: {
    fontSize: SIZES.fontHuge,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    letterSpacing: -3,
    color: COLORS.foreground,
    marginTop: 8,
    textTransform: 'uppercase',
  },
  statsGrid: {
    flexDirection: 'row',
    borderWidth: 4,
    borderColor: COLORS.black,
    backgroundColor: COLORS.white,
    marginBottom: 24,
  },
  statBox: { flex: 1, padding: 16 },
  vBorder: { borderLeftWidth: 4, borderColor: COLORS.black },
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
    color: COLORS.foreground,
    letterSpacing: -1,
  },
  actionsRow: { flexDirection: 'row', gap: 12, marginBottom: 30 },
  actionBtn: { flex: 1 },
  sectionDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  hLine: {
    flex: 1,
    height: 4,
    backgroundColor: COLORS.foreground,
    marginLeft: 12,
  },
  list: { paddingBottom: 40 },
  txWrapper: { marginBottom: 16 },
  txItem: { padding: 12 },
  txRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  txMain: { flex: 1 },
  txDate: {
    fontSize: 8,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: '#666',
    marginBottom: 4,
  },
  txType: {
    fontSize: 14,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.foreground,
    textTransform: 'uppercase',
    letterSpacing: -0.5,
  },
  txSide: { alignItems: 'flex-end', gap: 8 },
  txAmount: {
    fontSize: 18,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.foreground,
    letterSpacing: -0.5,
  },
});

export default WalletMain;
