import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import SkeletonLoaderName from '../SkeletonLoader/SkeletonLoaderName';

export default function LogoHeader({userProfile, isLoading}) {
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
        {isLoading ? (
          <SkeletonLoaderName />
        ) : (
          <Text
            style={{
              fontSize: hp(2),
              color: 'black',
              fontFamily: 'Roboto',
              fontWeight: '700',
            }}>
            {userProfile ? userProfile[0]?.EmployeeName : ''}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
