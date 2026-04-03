import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView } from 'react-native';
import { COLORS, SIZES, TYPOGRAPHY } from '../theme';
import Icon from 'react-native-vector-icons/Ionicons';
import { OrganicCard } from '../components/OrganicCard';
import { OrganicBadge } from '../components/OrganicBadge';
import { OrganicBlob } from '../components/OrganicBlob';
import { GrainTexture } from '../components/GrainTexture';

const Notifications = () => {
  const NOTIFS = [
    { id: '1', title: 'CLAIM APPROVED', body: '₹500 CREDITED FOR RAIN IN VELACHERY.', date: '10 MINS AGO', type: 'success' },
    { id: '2', title: 'HIGH RISK ALERT', body: 'HEAVY RAIN DETECTED. PROTECTION ACTIVE.', date: '1 HOUR AGO', type: 'warning' },
    { id: '3', title: 'SYSTEM UPDATE', body: 'WEEKLY PREMIUM LOGGED AT ₹50.', date: 'YESTERDAY', type: 'info' },
  ];

  const renderItem = ({ item, index }) => (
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
        {/* <Text style={styles.sectionDigit}>MOD_07 / ALERTS</Text> */}
        <View style={styles.yellowHeaderBlock}>
          <Text style={styles.title}>SYSTEM</Text>
        </View>
      </View>
      <FlatList
        data={NOTIFS}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <View style={styles.compositionHeader}>
            <View style={styles.hLine} />
            <OrganicBlob color="primary" size={20} opacity={0.8} shapeIndex={0} style={{marginLeft: 12}} />
          </View>
        )}
      />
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
    marginBottom: 8 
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
    color: COLORS.foreground 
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
    marginBottom: 12 
  },
  notifTitle: { 
    color: COLORS.foreground, 
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900', 
    fontSize: 14, 
    letterSpacing: 0.5,
    textTransform: 'uppercase'
  },
  notifBody: { 
    color: COLORS.foreground, 
    fontFamily: TYPOGRAPHY.fontFamily,
    fontSize: 11, 
    fontWeight: '700', 
    lineHeight: 18, 
    opacity: 0.7,
    letterSpacing: 0.5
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
    letterSpacing: 1 
  }
});

export default Notifications;
