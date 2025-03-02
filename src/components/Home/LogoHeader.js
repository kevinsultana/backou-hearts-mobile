import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import SkeletonLoaderName from '../SkeletonLoader/SkeletonLoaderName';
import Globalstyle from '../../style/globalstyle';

export default function LogoHeader({userProfile, isLoading}) {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/LogoHino.png')}
        style={styles.image}
      />
      <View
        style={{
          marginLeft: wp(3),
          justifyContent: 'center',
        }}>
        <Text style={[Globalstyle.text12400, styles.textBlack]}>Welcome,</Text>
        {isLoading ? (
          <SkeletonLoaderName />
        ) : (
          <Text style={[Globalstyle.text16700, styles.textBlack]}>
            {userProfile ? userProfile[0]?.EmployeeName : ''}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  textBlack: {
    color: Globalstyle.blackColor,
  },
  image: {
    width: wp(10),
    height: hp(5),
    resizeMode: 'contain',
  },
  container: {
    flexDirection: 'row',
  },
});
