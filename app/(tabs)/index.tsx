import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { Config } from '../../constants/config'; // Yeni oluşturduğumuz dosyayı çağır

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <WebView 
        source={{ uri: Config.SERVER_URL }} // Sabit adresi buradan alıyoruz
        style={styles.container}
        javaScriptEnabled={true}
        domStorageEnabled={true}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});