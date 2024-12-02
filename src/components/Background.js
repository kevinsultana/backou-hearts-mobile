import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';

export default function Background() {
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Image
        source={require('../assets/background.png')}
        style={{
          resizeMode: 'cover',
          width: '100%',
          height: '100%',
          opacity: 0.5,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
