import React from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { OrganicBadge } from '../components/OrganicBadge';
import { OrganicCard } from '../components/OrganicCard';
import { GrainTexture } from '../components/GrainTexture';
import { OrganicBlob } from '../components/OrganicBlob';
import { MOCK_NOTIFICATIONS } from '../mockData';
import { COLORS, SIZES, TYPOGRAPHY } from '../theme';

const NotificationsMain = () => {
  const renderItem = ({ item, index }: { item: (typeof MOCK_NOTIFICATIONS)[number]; index: number }) => (
    <View style={styles.notifWrapper}>
      <OrganicCard
        style={styles.notifCard}
        shapeVariant={index % 2 === 0 ? 'blob2' : 'blob4'}
        shadow="soft"
      >
        <View style={styles.contentRow}>
          <View style={styles.notifInfo}>
            <View style={styles.titleRow}>
              <Text style={styles.notifTitle}>{item.title}</Text>
              <OrganicBadge
                label={item.type}
                variant={item.type === 'success' ? 'success' : item.type === 'warning' ? 'warning' : 'muted'}
              />
            </View>
            <Text style={styles.notifBody}>{item.body}</Text>
            <View style={styles.footerRow}>
              <Text style={styles.notifDate}>{item.date}</Text>
              <OrganicBlob color={item.type === 'warning' ? 'primary' : 'secondary'} size={12} opacity={0.8} shapeIndex={1} />
            </View>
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
          <Text style={styles.title}>ALERTS</Text>
        </View>
      </View>
      <FlatList
        data={MOCK_NOTIFICATIONS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <View style={styles.compositionHeader}>
            <View style={styles.hLine} />
            <OrganicBlob color="primary" size={20} opacity={0.8} shapeIndex={0} style={{ marginLeft: 12 }} />
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: SIZES.padding, marginTop: 20 },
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
  list: { paddingHorizontal: SIZES.padding, paddingBottom: 40 },
  compositionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  hLine: {
    flex: 1,
    height: 4,
    backgroundColor: COLORS.foreground,
  },
  notifWrapper: { marginBottom: 20 },
  notifCard: { padding: 12 },
  contentRow: { flexDirection: 'row' },
  notifInfo: { flex: 1 },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  notifTitle: {
    flex: 1,
    color: COLORS.foreground,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    fontSize: 14,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  notifBody: {
    color: COLORS.foreground,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 18,
    opacity: 0.7,
    letterSpacing: 0.5,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  notifDate: {
    color: '#666',
    fontFamily: TYPOGRAPHY.fontFamily,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
});

export default NotificationsMain;
