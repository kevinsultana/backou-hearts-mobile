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
        source={require('../assets/LogoHino.png')}
        style={{
          width: widthPercentageToDP(9),
          height: heightPercentageToDP(4),
          resizeMode: 'cover',
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
