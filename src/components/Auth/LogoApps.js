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
        source={require('../../assets/LogoHearts.png')}
        style={styles.Image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  Image: {
    width: wp(30),
    height: hp(15),
    resizeMode: 'contain',
  },
});
