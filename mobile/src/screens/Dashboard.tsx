import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { COLORS, SIZES, TYPOGRAPHY, SHADOWS } from '../theme';
import { MOCK_USER, MOCK_RISK_ZONES } from '../mockData';
import Icon from 'react-native-vector-icons/Ionicons';
import { OrganicCard } from '../components/OrganicCard';
import { OrganicBadge } from '../components/OrganicBadge';
import { OrganicButton } from '../components/OrganicButton';
import { OrganicBlob } from '../components/OrganicBlob';
import { GrainTexture } from '../components/GrainTexture';
import { ScreenProps } from '../types';

const Dashboard = ({ navigation }: ScreenProps<'Dashboard'>) => {
  return (
    <SafeAreaView style={styles.container}>
      <GrainTexture opacity={0.03} />

      {/* Decorative organic blobs */}
      <OrganicBlob color="primary" size={200} opacity={0.08} shapeIndex={2} style={styles.blob1} />
      <OrganicBlob color="secondary" size={160} opacity={0.06} shapeIndex={4} style={styles.blob2} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Organic Header */}
        <View style={styles.header}>
          <View style={styles.titleBlock}>
            <Text style={styles.greeting}>Your Protection</Text>
            <Text style={styles.title}>Dashboard</Text>
          </View>
          <TouchableOpacity
            style={styles.headerRight}
            onPress={() => navigation.navigate('Notifications')}
          >
            <Icon name="notifications-outline" size={26} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        {/* Status Card - Warm and Welcoming */}
        <OrganicCard
          shapeVariant="blob1"
          style={styles.statusCard}
          shadow="float"
        >
          <OrganicBlob color="accent" size={120} opacity={0.15} shapeIndex={6} style={styles.cardBlob} />
          <View style={styles.statusBadge}>
            <View style={styles.activeDot} />
            <Text style={styles.statusText}>Active Coverage</Text>
          </View>
          <Text style={styles.userName}>{MOCK_USER.name}</Text>
          <Text style={styles.locationText}>{MOCK_USER.area}</Text>
        </OrganicCard>

        {/* Stats - Soft Grid */}
        <View style={styles.statsRow}>
          <OrganicCard
            style={styles.statCard}
            shapeVariant="blob3"
            variant="muted"
            shadow="soft"
          >
            <Text style={styles.statLabel}>Weekly Premium</Text>
            <Text style={styles.statValue}>₹{MOCK_USER.premium}</Text>
            <View style={styles.statIcon}>
              <Icon name="calendar-outline" size={18} color={COLORS.primary} />
            </View>
          </OrganicCard>

          <OrganicCard
            style={styles.statCard}
            shapeVariant="blob5"
            variant="accent"
            shadow="soft"
          >
            <Text style={styles.statLabel}>Coverage Amount</Text>
            <Text style={styles.statValue}>₹{MOCK_USER.coverage}</Text>
            <View style={styles.statIcon}>
              <Icon name="shield-checkmark-outline" size={18} color={COLORS.secondary} />
            </View>
          </OrganicCard>
        </View>

        {/* Risk Analysis - Natural Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Risk Overview</Text>
          <View style={styles.softDivider} />
        </View>

        <OrganicCard
          shapeVariant="blob2"
          style={styles.riskCard}
          shadow="medium"
        >
          {MOCK_RISK_ZONES.map((zone, idx) => (
            <View key={zone.id} style={[styles.riskRow, idx > 0 && styles.riskBorder]}>
              <View style={styles.riskLeft}>
                <View style={[styles.riskDot, { backgroundColor: idx % 2 === 0 ? COLORS.primary : COLORS.secondary }]} />
                <Text style={styles.riskArea}>{zone.area}</Text>
              </View>
              <OrganicBadge
                label={zone.risk}
                variant={zone.risk === 'High' ? 'warning' : 'success'}
                size="small"
              />
            </View>
          ))}
        </OrganicCard>

        {/* Quick Actions - Organic Navigation */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.softDivider} />
        </View>

        <View style={styles.navModule}>
          <View style={styles.navGrid}>
            <OrganicButton
              title="View Claims"
              onPress={() => navigation.navigate('Claims')}
              variant="secondary"
              size="medium"
              style={styles.navBtn}
            />
            <OrganicButton
              title="My Wallet"
              onPress={() => navigation.navigate('Wallet')}
              variant="outline"
              size="medium"
              style={styles.navBtn}
            />
          </View>

          <View style={{ height: 16 }} />

          <OrganicButton
            title="Submit New Claim"
            onPress={() => navigation.navigate('ManualClaim')}
            variant="primary"
            size="large"
          />
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  scroll: {
    padding: SIZES.padding
  },

  // Background blobs
  blob1: { position: 'absolute', top: -80, right: -60 },
  blob2: { position: 'absolute', bottom: 100, left: -50 },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 32,
    marginTop: 12
  },
  titleBlock: {
    flex: 1
  },
  greeting: {
    fontSize: SIZES.fontSmall,
    fontFamily: TYPOGRAPHY.fontFamily,
    color: COLORS.mutedForeground,
    marginBottom: 4,
  },
  title: {
    fontSize: SIZES.fontDisplay,
    fontFamily: TYPOGRAPHY.fontFamilyHeading,
    fontWeight: '600',
    color: COLORS.foreground,
    letterSpacing: -0.5,
  },
  headerRight: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.muted,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#5D7052',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },

  // Status Card
  statusCard: {
    marginBottom: 24,
    position: 'relative',
    overflow: 'hidden',
  },
  cardBlob: {
    position: 'absolute',
    right: -40,
    top: -30,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: `${COLORS.success}15`,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: SIZES.radiusFull,
    marginBottom: 16,
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.success,
    marginRight: 6,
  },
  statusText: {
    fontSize: SIZES.fontSmall,
    fontFamily: TYPOGRAPHY.fontFamilyBold,
    fontWeight: '700',
    color: COLORS.success,
  },
  userName: {
    fontSize: SIZES.fontTitle,
    fontFamily: TYPOGRAPHY.fontFamilyBold,
    fontWeight: '700',
    color: COLORS.foreground,
    marginBottom: 4,
  },
  locationText: {
    fontSize: SIZES.fontMedium,
    fontFamily: TYPOGRAPHY.fontFamily,
    color: COLORS.mutedForeground,
  },

  // Stats
  statsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    position: 'relative',
  },
  statLabel: {
    fontSize: SIZES.fontTiny,
    fontFamily: TYPOGRAPHY.fontFamilyBold,
    fontWeight: '700',
    color: COLORS.mutedForeground,
    marginBottom: 6,
  },
  statValue: {
    fontSize: SIZES.fontTitle,
    fontFamily: TYPOGRAPHY.fontFamilyBold,
    fontWeight: '700',
    color: COLORS.foreground,
  },
  statIcon: {
    position: 'absolute',
    top: 16,
    right: 16,
    opacity: 0.4,
  },

  // Section Headers
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: SIZES.fontLarge,
    fontFamily: TYPOGRAPHY.fontFamilyBold,
    fontWeight: '700',
    color: COLORS.foreground,
    marginBottom: 8,
  },
  softDivider: {
    height: 2,
    backgroundColor: COLORS.primary,
    width: 40,
    borderRadius: 2,
    opacity: 0.3,
  },

  // Risk Card
  riskCard: {
    marginBottom: 32,
  },
  riskRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  riskBorder: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginTop: 2,
  },
  riskLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  riskDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 12,
  },
  riskArea: {
    fontSize: SIZES.fontMedium,
    fontFamily: TYPOGRAPHY.fontFamily,
    color: COLORS.foreground,
  },

  // Navigation Module
  navModule: {
    marginBottom: 20
  },
  navGrid: {
    flexDirection: 'row',
    gap: 16
  },
  navBtn: {
    flex: 1
  },
});

export default Dashboard;
