import React, { useRef, useEffect, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import { OrganicCard } from '../components/OrganicCard';
import { OrganicButton } from '../components/OrganicButton';
import { GrainTexture } from '../components/GrainTexture';
import { MOCK_USER } from '../mockData';
import { COLORS, SIZES, TYPOGRAPHY } from '../theme';
import Icon from 'react-native-vector-icons/Ionicons';

const ChatbotMain = () => {
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hi! I\'m GigShield AI. Ask me about premiums, policy rules, or your claim status.', isUser: false },
  ]);
  const [input, setInput] = useState('');
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    flatListRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userText = input;
    const nextMessages = [...messages, { id: Date.now().toString(), text: userText, isUser: true }];
    setMessages(nextMessages);
    setInput('');

    setTimeout(() => {
      const lower = input.toLowerCase();
      let reply = 'I can explain premium drivers, policy limits, or the claim flow. What would you like to know?';

      if (lower.includes('premium') || lower.includes('price')) {
        reply = `Your weekly premium is ₹${MOCK_USER.premium}. It's calculated based on rainfall, air quality, traffic patterns, flood history, location, and disruption frequency in your area.`;
      } else if (lower.includes('policy')) {
        reply = `Your Flex Weekly Shield is active with a cover window from 6 AM to 11 PM. The maximum payout is ₹${MOCK_USER.coverage}.`;
      } else if (lower.includes('claim')) {
        reply = 'Auto claims trigger when rainfall exceeds 40mm, air quality index exceeds 300, traffic congestion exceeds 80%, or a curfew is detected in your area.';
      }

      flatListRef.current?.scrollToEnd({ animated: true });
      setMessages((prev) => [...prev, { id: `${Date.now()}-bot`, text: reply, isUser: false }]);
    }, 600);
  };

  const renderMessage = ({ item }: { item: (typeof messages)[number] }) => (
    <View style={[styles.bubbleWrapper, item.isUser ? styles.userWrapper : styles.botWrapper]}>
      <OrganicCard 
        style={[styles.messageBubble, item.isUser ? styles.userBubble : styles.botBubble]} 
        shapeVariant={item.isUser ? 'blob3' : 'blob4'} 
        shadow="soft"
        withTexture={false}
      >
        <Text style={[styles.messageText, item.isUser ? { color: COLORS.primaryForeground } : { color: COLORS.foreground }]}>
          {item.text}
        </Text>
      </OrganicCard>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <GrainTexture opacity={0.02} />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>GigShield Assistant</Text>
        <Text style={styles.subtitle}>Ask me anything about your coverage</Text>
      </View>

      {/* Messages List */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />

      {/* Input Area - Wrapped in KeyboardAvoidingView */}
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
        style={styles.keyboardAvoidingView}
      >
        <View style={styles.inputModule}>
          <View style={styles.inputContainer}>
            <Icon name="chatbubble-outline" size={20} color={COLORS.primary} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Type your question..."
              placeholderTextColor={COLORS.mutedForeground}
              value={input}
              onChangeText={setInput}
              multiline={false}
              maxLength={200}
            />
          </View>
          <OrganicButton 
            title="Send" 
            onPress={handleSend} 
            variant="primary" 
            size="medium"
            style={styles.sendBtn} 
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: COLORS.background 
  },
  keyboardAvoidingView: {
    flex: 0,
  },
  header: { 
    paddingHorizontal: SIZES.padding,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  title: {
    fontSize: SIZES.fontTitle,
    fontFamily: TYPOGRAPHY.fontFamilyBold,
    fontWeight: '700',
    color: COLORS.foreground,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: SIZES.fontSmall,
    fontFamily: TYPOGRAPHY.fontFamily,
    color: COLORS.mutedForeground,
  },
  list: { 
    paddingHorizontal: SIZES.padding, 
    paddingVertical: 16,
    paddingBottom: 20,
    flexGrow: 1,
  },
  bubbleWrapper: { 
    marginBottom: 12, 
    maxWidth: '85%', 
    position: 'relative' 
  },
  userWrapper: { 
    alignSelf: 'flex-end',
    marginRight: 8,
  },
  botWrapper: { 
    alignSelf: 'flex-start',
    marginLeft: 8,
  },
  messageBubble: { 
    padding: 14,
    minHeight: 44,
    justifyContent: 'center',
  },
  userBubble: {
    backgroundColor: COLORS.primary,
  },
  botBubble: {
    backgroundColor: COLORS.muted,
  },
  messageText: {
    fontSize: SIZES.fontMedium,
    fontFamily: TYPOGRAPHY.fontFamily,
    fontWeight: '400',
    color: COLORS.foreground,
    lineHeight: 22,
  },
  inputModule: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.padding,
    paddingVertical: 12,
    paddingBottom: 16,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: 12,
    alignItems: 'flex-end',
  },
  inputContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusFull,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    minHeight: 48,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: SIZES.fontMedium,
    fontFamily: TYPOGRAPHY.fontFamily,
    color: COLORS.foreground,
    maxHeight: 100,
  },
  sendBtn: { 
    paddingHorizontal: 20,
    alignSelf: 'center',
  },
});

export default ChatbotMain;
