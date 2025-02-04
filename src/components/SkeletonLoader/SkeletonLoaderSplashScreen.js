import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function SkeletonLoaderSplashScreen() {
  return (
    <SkeletonPlaceholder>
      <View>
        <View
          style={{
            marginTop: wp(23),
            marginBottom: wp(21),
            marginHorizontal: wp(35),
            width: wp(29),
            height: wp(31),
            borderRadius: wp(4),
          }}
        />
        <View
          style={{
            marginHorizontal: wp(4),
            width: wp(20),
            height: wp(5),
            borderRadius: wp(1),
          }}
        />
        <View
          style={{
            marginTop: wp(2),
            marginHorizontal: wp(4),
            width: wp(90),
            height: wp(10),
            borderRadius: wp(1),
          }}
        />
        <View
          style={{
            marginTop: wp(4),
            marginHorizontal: wp(4),
            width: wp(20),
            height: wp(5),
            borderRadius: wp(1),
          }}
        />
        <View
          style={{
            marginTop: wp(2),
            marginHorizontal: wp(4),
            width: wp(90),
            height: wp(10),
            borderRadius: wp(1),
          }}
        />
        <View
          style={{
            marginTop: wp(4),
            width: wp(20),
            height: wp(5),
            borderRadius: wp(1),
            alignSelf: 'flex-end',
            marginHorizontal: wp(6),
          }}
        />
        <View
          style={{
            marginTop: wp(16),
            width: wp(90),
            height: wp(10),
            borderRadius: wp(3),
            marginHorizontal: wp(4),
          }}
        />
        <View
          style={{
            marginTop: wp(32),
            width: wp(10),
            height: wp(10),
            borderRadius: wp(1),
            alignSelf: 'center',
          }}
        />
        <View
          style={{
            marginTop: wp(3),
            width: wp(56),
            height: wp(3),
            borderRadius: wp(1),
            alignSelf: 'center',
          }}
        />
      </View>
    </SkeletonPlaceholder>
  );
}

const styles = StyleSheet.create({});
