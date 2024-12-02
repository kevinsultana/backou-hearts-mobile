import {Image, StyleSheet, View} from 'react-native';
import React from 'react';

export default function LogoHino() {
  return (
    <View>
      <Image
        source={require('../assets/LogoHino.png')}
        style={{
          width: 36,
          height: 34,
          resizeMode: 'contain',
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
