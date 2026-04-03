import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { COLORS, SIZES, TYPOGRAPHY } from '../theme';
import Icon from 'react-native-vector-icons/Ionicons';
import { OrganicCard } from '../components/OrganicCard';
import { OrganicButton } from '../components/OrganicButton';
import { OrganicBlob } from '../components/OrganicBlob';
import { GrainTexture } from '../components/GrainTexture';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { id: '1', text: "GIGSHIELD ASSISTANT LINKED. HOW CAN I ASSIST IN YOUR OPERATIONS?", isUser: false },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = { id: Date.now().toString(), text: input.toUpperCase(), isUser: true };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      let botText = "ANALYZING TELEMETRY...";
      const lowerInput = input.toLowerCase();
      if (lowerInput.includes('claim')) {
         botText = "PENDING CLAIM DETECTED: VEL-600042. AI VERIFICATION IN PROGRESS.";
      } else if (lowerInput.includes('risk')) {
         botText = "CURRENT RISK: ELEVATED. ADVISE CAUTION IN VELACHERY ZONE.";
      } else {
         botText = "I CAN MONITOR CLAIMS, RISK LEVELS, OR PAYOUTS. SPECIFY COMMAND.";
      }
      
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), text: botText.toUpperCase(), isUser: false }]);
    }, 800);
  };

  const renderMessage = ({ item }) => (
    <View style={[styles.bubbleWrapper, item.isUser ? styles.userWrapper : styles.botWrapper]}>
      <OrganicCard 
        style={[
          styles.messageBubble, 
          item.isUser ? styles.userBubble : styles.botBubble
        ]}
        shapeVariant={item.isUser ? 'blob1' : 'blob2'}
        shadow="soft"
      >
        <Text style={[styles.messageText, item.isUser ? { color: COLORS.white } : null]}>{item.text}</Text>
      </OrganicCard>
      {item.isUser && (
        <OrganicBlob type="triangle" color="secondary" size={12} style={styles.userTail} />
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <GrainTexture opacity={0.1} />
      <View style={styles.header}>
        <View style={styles.yellowHeaderBlock}>
          <Text style={styles.title}>ASSIST</Text>
        </View>
      </View>

      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
      
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
      >
        <View style={styles.inputModule}>
           <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Type a message..."
                placeholderTextColor="rgba(0,0,0,0.3)"
                value={input}
                onChangeText={setInput}
              />
           </View>
           <OrganicButton 
             title="SEND" 
             onPress={handleSend} 
             variant="secondary" 
             style={styles.sendBtn}
           />
        </View>
      </KeyboardAvoidingView>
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
  list: { padding: SIZES.padding, paddingBottom: 40 },
  bubbleWrapper: { marginBottom: 16, maxWidth: '85%', position: 'relative' },
  userWrapper: { alignSelf: 'flex-end' },
  botWrapper: { alignSelf: 'flex-start' },
  messageBubble: { padding: 12 },
  userBubble: { 
    backgroundColor: COLORS.secondary,
    borderWidth: 2,
    borderColor: COLORS.black,
  },
  botBubble: { 
    backgroundColor: COLORS.white,
    borderWidth: 4,
    borderColor: COLORS.black,
  },
  messageText: { 
    fontSize: 12, 
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900', 
    color: COLORS.foreground, 
    lineHeight: 18, 
    letterSpacing: 0.5 
  },
  userTail: {
    position: 'absolute',
    bottom: -6,
    right: 10,
    transform: [{ rotate: '180deg' }]
  },
  inputModule: { 
    flexDirection: 'row', 
    padding: 16, 
    backgroundColor: COLORS.background, 
    borderTopWidth: 4, 
    borderColor: COLORS.black,
    gap: 12
  },
  inputContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 4,
    borderColor: COLORS.black,
    justifyContent: 'center',
  },
  input: { 
    height: 50, 
    paddingHorizontal: 16,
    fontSize: 14,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '900',
    color: COLORS.foreground,
    letterSpacing: 1
  },
  sendBtn: { width: 90 },
});

export default Chatbot;
