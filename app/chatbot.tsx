import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, KeyboardAvoidingView, Platform, ActivityIndicator, Alert } from 'react-native';
import { ArrowLeft, Send, User, Bot, Leaf } from 'lucide-react-native';
import { router } from 'expo-router';

// LangChain + Gemini
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage } from "@langchain/core/messages";

const GEMINI_API_KEY = "AIzaSyDM1IY5BgrYl5qKNZB4UWZY0Pbaly5yMKE"; // Use secure env variables in production

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

export default function ChatbotScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your AI plant expert 🌱. Ask me about plant care, diseases, or gardening tips!",
      isBot: true,
      timestamp: new Date(),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  // Initialize LLM
  const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    apiKey: GEMINI_API_KEY,
  });

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText.trim(),
      isBot: false,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);
    scrollToBottom();

    try {
      // LLM system prompt
      const systemInstruction = `
        You are a friendly, concise AI plant expert.
        Provide advice on plant care, disease detection, and gardening.
        Keep answers beginner-friendly and under 100 words unless detailed explanation is needed.
        Keep the answer very short and to the point, dont overwxplain anything and maximum answer range should be 50 words enless asked to explain in detail.
        if detail explaination is needed go max upto 100 words
      `;

      const res = await model.invoke([
        new HumanMessage({
          content: [{ type: "text", text: userMessage.text }],
          system: systemInstruction,
        }),
      ]);

      const botText = Array.isArray(res.content)
        ? res.content[0]?.text || "Sorry, I couldn't understand that."
        : typeof res.content === "string"
        ? res.content
        : "Sorry, something went wrong.";

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botText,
        isBot: true,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMessage]);
      scrollToBottom();
    } catch (error) {
      console.error("Gemini API error:", error);
      Alert.alert("Error", "Could not connect to AI. Check API key/network.");

      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Error: I'm having trouble connecting to my knowledge base.",
        isBot: true,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const renderMessage = (msg: Message) => (
    <View key={msg.id} style={[styles.messageContainer, msg.isBot ? styles.botContainer : styles.userContainer]}>
      <View style={styles.messageHeader}>
        <View style={[styles.avatar, { backgroundColor: msg.isBot ? '#22C55E15' : '#3B82F615' }]}>
          {msg.isBot ? <Bot size={16} color="#22C55E" /> : <User size={16} color="#3B82F6" />}
        </View>
        <Text style={styles.timestamp}>{msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
      </View>
      <View style={[styles.bubble, msg.isBot ? styles.botBubble : styles.userBubble]}>
        <Text style={[styles.text, msg.isBot ? styles.botText : styles.userText]}>{msg.text}</Text>
      </View>
    </View>
  );

  const handleBackPress = () => router.back();

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
          <ArrowLeft size={24} color="#374151" />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>AI Plant Expert</Text>
          <Text style={styles.headerSubtitle}>Online • Powered by Gemini</Text>
        </View>
        <View style={styles.botIcon}>
          <Leaf size={24} color="#22C55E" />
        </View>
      </View>

      {/* Messages */}
      <ScrollView ref={scrollViewRef} style={styles.chatArea} contentContainerStyle={{ paddingVertical: 10 }} showsVerticalScrollIndicator={false}>
        {messages.map(renderMessage)}
        {isTyping && (
          <View style={[styles.messageContainer, styles.botContainer]}>
            <View style={styles.messageHeader}>
              <View style={[styles.avatar, { backgroundColor: '#22C55E15' }]}><Bot size={16} color="#22C55E" /></View>
              <Text style={styles.timestamp}>...</Text>
            </View>
            <View style={[styles.bubble, styles.botBubble]}>
              <ActivityIndicator size="small" color="#374151" style={{ marginRight: 8 }} />
              <Text style={styles.typingText}>AI is thinking...</Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Input */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Ask about plant care, diseases, tips..."
          value={inputText}
          onChangeText={setInputText}
          multiline
          maxLength={500}
          editable={!isTyping}
          placeholderTextColor="#9CA3AF"
        />
        <TouchableOpacity
          style={[styles.sendButton, inputText.trim() && !isTyping ? styles.sendButtonActive : styles.sendButtonInactive]}
          onPress={handleSendMessage}
          disabled={!inputText.trim() || isTyping}
        >
          <Send size={20} color={inputText.trim() && !isTyping ? 'white' : '#9CA3AF'} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6fdf6' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
  backButton: { marginRight: 12 },
  headerInfo: { flex: 1 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#2e7d32' },
  headerSubtitle: { fontSize: 12, color: '#4caf50' },
  botIcon: { marginLeft: 8 },
  chatArea: { flex: 1, paddingHorizontal: 16 },
  messageContainer: { marginVertical: 6 },
  messageHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  avatar: { width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  timestamp: { fontSize: 10, color: '#6B7280', marginLeft: 6 },
  bubble: { padding: 10, borderRadius: 12, maxWidth: '85%' },
  botContainer: { alignSelf: 'flex-start' },
  userContainer: { alignSelf: 'flex-end' },
  botBubble: { backgroundColor: '#e8f5e9' },
  userBubble: { backgroundColor: '#dbeafe' },
  text: { fontSize: 14 },
  botText: { color: '#1b5e20' },
  userText: { color: '#1e40af' },
  typingText: { color: '#374151', fontStyle: 'italic' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', padding: 12, borderTopWidth: 1, borderTopColor: '#E5E7EB', backgroundColor: 'white' },
  input: { flex: 1, padding: 10, borderRadius: 10, backgroundColor: '#f3f4f6', fontSize: 14, maxHeight: 100 },
  sendButton: { marginLeft: 8, padding: 10, borderRadius: 10 },
  sendButtonActive: { backgroundColor: '#22C55E' },
  sendButtonInactive: { backgroundColor: '#E5E7EB' },
});