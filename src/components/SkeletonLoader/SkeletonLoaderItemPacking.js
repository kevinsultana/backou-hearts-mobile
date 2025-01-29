import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function SkeletonLoaderItemPacking() {
  return (
    <SkeletonPlaceholder>
      <View style={{borderRadius: wp(2), marginHorizontal: wp(5)}}>
        <View style={{width: wp(20), height: wp(5)}} />
        <View
          style={{
            marginTop: wp(1),
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <View style={{width: wp(45), height: wp(5)}} />
          <View style={{width: wp(15), height: wp(5)}} />
        </View>
      </View>
      <View
        style={{
          marginTop: wp(2),
          marginHorizontal: wp(5),
          width: wp(90),
          height: wp(0.25),
        }}
      />
      <View style={{borderRadius: wp(2), marginHorizontal: wp(5)}}>
        <View style={{width: wp(20), height: wp(5)}} />
        <View
          style={{
            marginTop: wp(1),
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <View style={{width: wp(45), height: wp(5)}} />
          <View style={{width: wp(15), height: wp(5)}} />
        </View>
      </View>
      <View
        style={{
          marginTop: wp(2),
          marginHorizontal: wp(5),
          width: wp(90),
          height: wp(0.25),
        }}
      />
      <View style={{borderRadius: wp(2), marginHorizontal: wp(5)}}>
        <View style={{width: wp(20), height: wp(5)}} />
        <View
          style={{
            marginTop: wp(1),
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <View style={{width: wp(45), height: wp(5)}} />
          <View style={{width: wp(15), height: wp(5)}} />
        </View>
      </View>
      <View
        style={{
          marginTop: wp(2),
          marginHorizontal: wp(5),
          width: wp(90),
          height: wp(0.25),
        }}
      />
    </SkeletonPlaceholder>
  );
}

const styles = StyleSheet.create({});
