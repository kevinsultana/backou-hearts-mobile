import {Button, StyleSheet, View} from 'react-native';
import React from 'react';
import Background from '../components/Background';

export default function SplashScreen({navigation}) {
  setTimeout(() => {
    navigation.replace('Login');
  }, 3000);

  return (
    <View style={{flex: 1}}>
      <Background />
      {/* <Button
        title="tes"
        onPress={() => {
          navigation.navigate('Login');
        }}
      /> */}
    </View>
  );
}

const styles = StyleSheet.create({});
