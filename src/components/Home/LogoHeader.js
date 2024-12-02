import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {getFontFamily} from '../../../assets/fonts/helper';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function LogoHeader() {
  return (
    <View style={{flexDirection: 'row'}}>
      <Image
        source={require('../../assets/LogoHino.png')}
        style={{width: wp(10), height: hp(5), resizeMode: 'contain'}}
      />
      <View
        style={{
          marginLeft: wp(3),
          justifyContent: 'center',
        }}>
        <Text
          style={{
            fontSize: hp(1.5),
            color: 'black',
            fontFamily: getFontFamily('Roboto', '400'),
          }}>
          Welcome,
        </Text>
        <Text
          style={{
            fontSize: hp(2),
            color: 'black',
            fontFamily: getFontFamily('Roboto', '700'),
          }}>
          Ery Wibowo
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
