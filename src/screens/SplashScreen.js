import {Button, SafeAreaView, StyleSheet, View} from 'react-native';
import React from 'react';
import Background from '../components/Background';

export default function SplashScreen({navigation}) {
  setTimeout(() => {
    navigation.replace('Login');
  }, 3000);

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
      <Background />
      {/* <Button
        title="tes"
        onPress={() => {
          navigation.navigate('Login');
        }}
      /> */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
