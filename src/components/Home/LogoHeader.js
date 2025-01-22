import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function LogoHeader({userProfile}) {
  // console.log('userProfile', userProfile);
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
            fontFamily: 'Roboto',
            fontWeight: '400',
          }}>
          Welcome,
        </Text>
        <Text
          style={{
            fontSize: hp(2),
            color: 'black',
            fontFamily: 'Roboto',
            fontWeight: '700',
          }}>
          {userProfile ? userProfile[0]?.ChangeUserName : ''}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
