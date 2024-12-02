import {Image, StyleSheet, View} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function LogoApps() {
  return (
    <View>
      <Image
        source={require('../assets/LogoHearts.png')}
        style={{
          width: wp(30),
          height: hp(15),
          resizeMode: 'contain',
          // marginVertical: 30,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
