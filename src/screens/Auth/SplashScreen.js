import {Button, SafeAreaView, StyleSheet, View} from 'react-native';
import React from 'react';
import Background from '../../components/Background';
import SkeletonLoaderSplashScreen from '../../components/SkeletonLoader/SkeletonLoaderSplashScreen';

export default function SplashScreen({navigation}) {
  setTimeout(() => {
    navigation.replace('Login');
  }, 3000);

  return (
    <SafeAreaView style={{backgroundColor: 'white', flex: 1}}>
      {/* <Background /> */}
      {/* <Button
        title="tes"s
        onPress={() => {
          navigation.navigate('Login');
          }}
          /> */}
      <SkeletonLoaderSplashScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
