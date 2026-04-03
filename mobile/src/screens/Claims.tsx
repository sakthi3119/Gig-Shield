import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView } from 'react-native';
import { COLORS, SIZES, TYPOGRAPHY } from '../theme';
import { MOCK_CLAIMS } from '../mockData';
import { OrganicCard } from '../components/OrganicCard';
import { OrganicBadge } from '../components/OrganicBadge';
import { OrganicBlob } from '../components/OrganicBlob';
import { GrainTexture } from '../components/GrainTexture';

const Claims = () => {
  const renderItem = ({ item }) => (
    <View style={styles.itemWrapper}>
      <OrganicCard 
        style={styles.claimItem}
        shapeVariant={item.status === 'Approved' ? 'blob2' : 'blob4'}
        shadow="soft"
      >
        <View style={styles.claimRow}>
          <View style={styles.mainInfo}>
             <Text style={styles.claimDate}>{item.date}</Text>
             <Text style={styles.claimArea}>{item.disruption}</Text>
          </View>
          <View style={styles.sideInfo}>
             <Text style={styles.claimAmount}>₹{item.amount}</Text>
             <OrganicBadge 
               label={item.status}
               variant={item.status === 'Approved' ? 'success' : item.status === 'Pending' ? 'muted' : 'warning'}
             />
          </View>
        </View>
      </OrganicCard>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <GrainTexture opacity={0.1} />
      <View style={styles.header}>
        <View style={styles.yellowBlock}>
          <Text style={styles.title}>HISTORY</Text>
        </View>
      </View>
      
      <FlatList
        data={MOCK_CLAIMS}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <View style={styles.compositionHeader}>
            <OrganicBlob color="primary" size={30} opacity={0.8} shapeIndex={0} style={{}} />
            <View style={styles.hLine} />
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
    color: COLORS.foreground 
  },
  list: { paddingHorizontal: SIZES.padding, paddingBottom: 40 },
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
  claimRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center' 
  },
  mainInfo: { flex: 1 },
  claimDate: { 
    fontSize: 8, 
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900', 
    color: '#666', 
    marginBottom: 4,
    letterSpacing: 1
  },
  claimArea: { 
    fontSize: 16, 
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900', 
    color: COLORS.foreground,
    letterSpacing: -0.5,
    textTransform: 'uppercase'
  },
  sideInfo: { alignItems: 'flex-end' },
  claimAmount: { 
    fontSize: 18, 
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900', 
    color: COLORS.foreground, 
    marginBottom: 4,
    letterSpacing: -0.5
  }
});

export default Claims;
