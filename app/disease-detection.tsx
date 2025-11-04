import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Alert, ActivityIndicator, Animated, Pressable } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system/legacy';
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage } from "@langchain/core/messages";

// ⚡ Initialize LangChain Gemini
const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash",
  apiKey: "AIzaSyDM1IY5BgrYl5qKNZB4UWZY0Pbaly5yMKE", // 🔑 Replace with env variable later
});

export default function DiseaseDetectionScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Animations
  const imageAnim = useRef(new Animated.Value(0)).current;
  const resultAnim = useRef(new Animated.Value(0)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;

  // Fade-in image preview
  useEffect(() => {
    if (image) {
      Animated.timing(imageAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
    }
  }, [image]);

  // Fade-in result
  useEffect(() => {
    if (result) {
      Animated.timing(resultAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
    }
  }, [result]);

  // 📸 Pick image
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission required', 'Please allow media access to upload images.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      base64: false,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setResult(null);
      imageAnim.setValue(0);
      resultAnim.setValue(0);
    }
  };

  // 🔍 Analyze plant disease
  const analyzeDisease = async () => {
    if (!image) {
      Alert.alert('No image selected', 'Please upload a plant image first.');
      return;
    }

    setLoading(true);
    try {
      const base64 = await FileSystem.readAsStringAsync(image, { encoding: "base64" });

      const refinedPrompt = `
        You are an expert plant pathologist. 
        Identify any disease in this plant image. 
        Provide output in these sections:
        - 🌱 Plant/Disease Name
        - 🦠 Symptoms
        - 🛡️ Prevention Methods
        - 💊 Cure / Treatment
        Provide step-by-step instructions for farmers, simple language, and any additional tips.
      `;

      const res = await model.invoke([
        new HumanMessage({
          content: [
            { type: "text", text: refinedPrompt },
            { type: "image_url", image_url: `data:image/jpeg;base64,${base64}` },
          ],
        }),
      ]);

      let output = "No result found.";
      if (typeof res.content === "string") {
        output = res.content;
      } else if (Array.isArray(res.content)) {
        const textPart = res.content.find((c) => c.type === "text");
        if (textPart && "text" in textPart) output = textPart.text;
      }

      setResult(output);
      resultAnim.setValue(0); // reset before animation
    } catch (error) {
      console.error(error);
      setResult("Error: Could not analyze the image.");
    } finally {
      setLoading(false);
    }
  };

  // Button press animation
  const handlePressIn = () => {
    Animated.spring(buttonScale, { toValue: 0.95, useNativeDriver: true }).start();
  };
  const handlePressOut = () => {
    Animated.spring(buttonScale, { toValue: 1, useNativeDriver: true }).start();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Plant Disease Detection</Text>
        <Text style={styles.subtitle}>Quickly identify plant diseases, understand symptoms, prevention, and treatment steps</Text>
      </View>

      {/* Instructions */}
      <View style={styles.instructions}>
        <Text style={styles.instructionTitle}>How to use:</Text>
        <Text style={styles.instructionText}>🌿 Tap "Upload Plant Image" to select your plant.</Text>
        <Text style={styles.instructionText}>📸 Make sure the affected area is clear and visible.</Text>
        <Text style={styles.instructionText}>🔍 Press "Analyze Disease" to get guidance.</Text>
        <Text style={styles.instructionText}>📖 The result includes plant name, symptoms, prevention, and treatment steps.</Text>
        <Text style={styles.instructionText}>💡 Tip: Use good lighting for better detection.</Text>
      </View>

      {/* Upload & Preview */}
      <View style={styles.content}>
        <Pressable onPress={pickImage} onPressIn={handlePressIn} onPressOut={handlePressOut}>
          <Animated.View style={[styles.uploadButton, { transform: [{ scale: buttonScale }] }]}>
            <Text style={styles.uploadText}>{image ? 'Change Image' : 'Upload Plant Image'}</Text>
          </Animated.View>
        </Pressable>

        {image && (
          <Animated.Image source={{ uri: image }} style={[styles.previewImage, { opacity: imageAnim }]} resizeMode="cover" />
        )}

        {/* Analyze Button */}
        <Pressable onPress={analyzeDisease} onPressIn={handlePressIn} onPressOut={handlePressOut}>
          <Animated.View style={[styles.analyzeButton, { transform: [{ scale: buttonScale }] }]}>
            <Text style={styles.analyzeText}>Analyze Disease</Text>
          </Animated.View>
        </Pressable>

        {loading && <ActivityIndicator size="large" color="#4caf50" style={{ marginTop: 16 }} />}

        {result && !loading && (
          <Animated.View style={[styles.resultBox, { opacity: resultAnim, transform: [{ translateY: resultAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }]}>
            <Text style={styles.resultTitle}>Analysis Result</Text>
            <Text style={styles.resultText}>{result}</Text>
          </Animated.View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6fdf6' },
  header: { padding: 24, paddingTop: 60, backgroundColor: '#c8e6c9', alignItems: 'center', borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  headerTitle: { fontSize: 26, color: '#2e7d32', fontWeight: '700' },
  subtitle: { color: '#2e7d32', marginTop: 6, fontSize: 14, textAlign: 'center', lineHeight: 20 },
  instructions: { backgroundColor: '#e8f5e9', padding: 16, borderRadius: 12, margin: 20 },
  instructionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 6, color: '#1b5e20' },
  instructionText: { fontSize: 14, color: '#2e7d32', lineHeight: 22, marginBottom: 4 },
  content: { padding: 20 },
  uploadButton: { backgroundColor: '#dcedc8', padding: 14, borderRadius: 12, alignItems: 'center', marginBottom: 20 },
  uploadText: { color: '#2e7d32', fontWeight: '600', fontSize: 16 },
  previewImage: { width: '100%', height: 220, borderRadius: 15, marginBottom: 20, borderWidth: 1, borderColor: '#a5d6a7' },
  analyzeButton: { backgroundColor: '#4caf50', padding: 16, borderRadius: 12, alignItems: 'center', marginBottom: 20 },
  analyzeText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  resultBox: { backgroundColor: '#e8f5e9', padding: 18, borderRadius: 12, borderLeftWidth: 4, borderLeftColor: '#4caf50' },
  resultTitle: { fontSize: 18, fontWeight: '700', marginBottom: 6, color: '#2e7d32' },
  resultText: { fontSize: 15, color: '#2e7d32', lineHeight: 22 },
});
