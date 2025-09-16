import React, { useEffect } from 'react';
import { View, ActivityIndicator, Image, StyleSheet } from 'react-native';

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    // Define a duração do splash (4 segundos)
    const timer = setTimeout(() => {
      navigation.replace('Home'); // Após o tempo, navega para a tela de Home
    }, 4000);

    return () => clearTimeout(timer); // Limpa o timer quando o componente for desmontado
  }, [navigation]);

  return (
    <View style={styles.splashContainer}>
      <Image source={{ uri: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fblog.fieroshop.com.br%2Fgrand-canyon-a-neve-transforma-a-paisagem-no-mais-famoso-canyon-do-mundo%2F&psig=AOvVaw2N_7pYzPx8eaLvmgaWNdmE&ust=1758065328293000&source=images&cd=vfe&opi=89978449&ved=2ahUKEwiZyKzs9duPAxUThWEGHeOmDrcQjRx6BAgAEBo' }} style={styles.splashImage} />
      <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />
    </View>
  );
};

const styles = StyleSheet.create({
    splachContainer: {
        flex: 1,
        justifycontent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',    
    },
    splashImage: {
        widht: 150,
        height: 150,
        marginBottom: 20,

    },
    loader:{
        marginTop: 20,
    },
});
export default SplashScreen;

