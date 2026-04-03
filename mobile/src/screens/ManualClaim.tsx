import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Image, SafeAreaView, ScrollView, Alert } from 'react-native';
import { COLORS, SIZES, TYPOGRAPHY } from '../theme';
import Icon from 'react-native-vector-icons/Ionicons';
import { OrganicButton } from '../components/OrganicButton';
import { OrganicCard } from '../components/OrganicCard';
import { OrganicBadge } from '../components/OrganicBadge';
import { OrganicBlob } from '../components/OrganicBlob';
import { GrainTexture } from '../components/GrainTexture';
import { ScreenProps } from '../types';
import * as ImagePicker from 'expo-image-picker';

const ManualClaim = ({ navigation }: ScreenProps<'ManualClaim'>) => {
  const [photo, setPhoto] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCapture = async () => {
    // Request permissions
    const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
    if (cameraPermission.status !== 'granted') {
      alert('Camera access is required to submit a manual claim.');
      return;
    }

    setLoading(true);
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
    setLoading(false);
  };

  const handleSelectFromGallery = async () => {
    const galleryPermission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (galleryPermission.status !== 'granted') {
      alert('Gallery access is required to import proof.');
      return;
    }

    setLoading(true);
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
    setLoading(false);
  };

  const toggleImageSource = () => {
    Alert.alert(
      'SELECT SOURCE',
      'CHOOSE HOW TO CAPTURE CLAIM EVIDENCE',
      [
        { text: 'CAMERA', onPress: handleCapture },
        { text: 'GALLERY', onPress: handleSelectFromGallery },
        { text: 'CANCEL', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <SafeAreaView style={styles.container}>
        <GrainTexture opacity={0.1} />
        <View style={styles.successContent}>
          <OrganicBlob color="primary" size={100} opacity={0.5} shapeIndex={2} style={styles.bigCircle} />
          {/* <Text style={styles.sectionDigit}>MOD_03 / VERIFIED</Text> */}
          <Text style={styles.hugeTitle}>SUBMITTED</Text>
          <View style={styles.divider} />
          <Text style={styles.successMessage}>
            EVIDENCE SECURED. AI REVIEW HAS STARTED AND THE CLAIM WILL MOVE TO PAYOUT AS SOON AS
            LOCATION AND EVENT DATA ARE VERIFIED.
          </Text>
          <OrganicButton 
            title="RETURN TO COMMAND" 
            onPress={() => navigation.navigate('Dashboard')} 
            variant="secondary"
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <GrainTexture opacity={0.1} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          {/* <Text style={styles.sectionDigit}>MOD_03 / EVIDENCE</Text> */}
          <View style={styles.yellowBlock}>
            <Text style={styles.title}>FILE PROOF</Text>
          </View>
          <Text style={styles.subtitle}>MANUAL CLAIM FALLBACK WITH PHOTO, GPS, AND TIMESTAMP EVIDENCE</Text>
        </View>

        <OrganicCard accentShape="square" shapeVariant="blob2" shadow="soft" style={styles.uploadCard}>
           <Text style={styles.label}>VISUAL_INPUT</Text>
           <TouchableOpacity 
             onPress={toggleImageSource} 
             disabled={loading}
             style={[styles.placeholderBox]}
           >
              {photo ? (
                <View style={styles.imageWrapper}>
                   <Image source={{ uri: photo }} style={styles.previewImage} />
                   <View style={styles.scanline} />
                </View>
              ) : (
                <View style={styles.dashedBorder}>
                  <Icon name="camera" size={48} color={COLORS.foreground} />
                  <Text style={styles.placeholderText}>{loading ? 'SYNCING...' : 'INITIATE_CAPTURE'}</Text>
                  <OrganicBlob color="primary" size={20} opacity={0.8} shapeIndex={1} style={styles.decoTriangle} />
                </View>
              )}
           </TouchableOpacity>
           {!photo && (
             <OrganicButton 
               title="ACTIVATE SENSORS" 
               onPress={toggleImageSource} 
               variant="outline" 
               style={{ marginTop: 24 }}
             />
           )}
        </OrganicCard>

        <View style={styles.telemetryTable}>
           <View style={styles.tableHeader}>
              <Text style={styles.label}>TELEMETRY_DATA</Text>
           </View>
           <View style={styles.tableRow}>
              <Text style={styles.inputLabel}>COORDINATES</Text>
              <Text style={styles.inputValue}>12.98° N, 80.21° E</Text>
           </View>
           <View style={[styles.tableRow, styles.rowBorder]}>
              <Text style={styles.inputLabel}>NETWORK</Text>
              <Text style={styles.inputValue}>ENCRYPTED / SECURE</Text>
           </View>
        </View>

        <View style={styles.spacer} />
        <OrganicButton 
          title={loading ? 'UPLOADING...' : 'INITIALIZE CLAIM'} 
          onPress={handleSubmit} 
          disabled={!photo || loading}
          variant="primary"
        />
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SIZES.padding },
  header: { marginTop: 20, marginBottom: 40 },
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
    paddingVertical: 8,
    alignSelf: 'flex-start',
    borderWidth: 4,
    borderColor: COLORS.black,
    marginBottom: 8,
  },
  title: { 
    fontSize: SIZES.fontDisplay, 
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900', 
    letterSpacing: -2, 
    color: COLORS.foreground 
  },
  subtitle: { 
    fontSize: 10, 
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '700', 
    color: COLORS.foreground, 
    opacity: 0.6, 
    marginTop: 4,
    letterSpacing: 1,
    textTransform: 'uppercase'
  },
  uploadCard: { marginBottom: 32 },
  label: { 
    fontSize: 10, 
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900', 
    color: COLORS.foreground, 
    marginBottom: 16, 
    letterSpacing: 2 
  },
  placeholderBox: { 
    height: 200, 
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.black,
  },
  imageWrapper: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  previewImage: { width: '100%', height: '100%' },
  scanline: {
    position: 'absolute',
    top: 50,
    left: 0,
    width: '100%',
    height: 2,
    backgroundColor: COLORS.primary,
    opacity: 0.5,
  },
  dashedBorder: { 
    flex: 1,
    borderWidth: 2, 
    borderColor: COLORS.foreground, 
    borderStyle: 'dashed', 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: COLORS.muted,
    position: 'relative'
  },
  decoTriangle: {
    position: 'absolute',
    bottom: 10,
    right: 10,
  },
  placeholderText: { 
    fontSize: 10, 
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900', 
    marginTop: 12, 
    opacity: 0.4,
    letterSpacing: 2
  },
  telemetryTable: { 
    borderWidth: 4, 
    borderColor: COLORS.black, 
    backgroundColor: COLORS.white,
    marginBottom: 32,
  },
  tableHeader: {
    padding: 16,
    borderBottomWidth: 4,
    borderColor: COLORS.black,
    backgroundColor: COLORS.muted,
  },
  tableRow: { padding: 16 },
  rowBorder: { borderTopWidth: 4, borderColor: COLORS.black },
  inputLabel: { 
    fontSize: 8, 
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900', 
    color: '#666', 
    marginBottom: 4,
    letterSpacing: 1
  },
  inputValue: { 
    fontSize: 14, 
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900', 
    color: COLORS.foreground,
    letterSpacing: 0.5
  },
  spacer: { height: 20 },
  successContent: { flex: 1, padding: SIZES.padding, justifyContent: 'center', position: 'relative' },
  bigCircle: { position: 'absolute', top: '10%', right: -20, opacity: 0.5 },
  hugeTitle: { 
    fontSize: 56, 
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900', 
    letterSpacing: -4, 
    color: COLORS.foreground, 
    lineHeight: 56,
    textTransform: 'uppercase'
  },
  divider: { 
    height: 8, 
    backgroundColor: COLORS.primary, 
    width: 80, 
    marginVertical: 32 
  },
  successMessage: { 
    fontSize: 12, 
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '700', 
    color: COLORS.foreground, 
    lineHeight: 18, 
    marginBottom: 48, 
    maxWidth: '80%',
    letterSpacing: 1,
    textTransform: 'uppercase'
  }
});

export default ManualClaim;
;
