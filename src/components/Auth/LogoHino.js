import {Image, StyleSheet, View} from 'react-native';
import React from 'react';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';

export default function LogoHino() {
  return (
    <View>
      <Image
        source={require('../../assets/LogoHino.png')}
        style={{
          width: widthPercentageToDP(8),
          height: widthPercentageToDP(8),
          resizeMode: 'contain',
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
