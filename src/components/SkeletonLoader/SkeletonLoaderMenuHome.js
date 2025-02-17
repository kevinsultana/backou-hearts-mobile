import {View, Text} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

export default function SkeletonLoaderMenuHome() {
  return (
    <SkeletonPlaceholder>
      <View
        style={{
          marginHorizontal: wp(6),
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: hp(3),
        }}>
        <View>
          <View
            style={{width: wp(14), height: wp(14), borderRadius: wp(1.5)}}
          />
          <View
            style={{
              marginTop: wp(2),
              width: wp(14),
              height: wp(5),
              borderRadius: wp(1.5),
            }}
          />
        </View>
        <View>
          <View
            style={{width: wp(14), height: wp(14), borderRadius: wp(1.5)}}
          />
          <View
            style={{
              marginTop: wp(2),
              width: wp(14),
              height: wp(5),
              borderRadius: wp(1.5),
            }}
          />
        </View>
        <View>
          <View
            style={{width: wp(14), height: wp(14), borderRadius: wp(1.5)}}
          />
          <View
            style={{
              marginTop: wp(2),
              width: wp(14),
              height: wp(5),
              borderRadius: wp(1.5),
            }}
          />
        </View>
        <View>
          <View
            style={{width: wp(14), height: wp(14), borderRadius: wp(1.5)}}
          />
          <View
            style={{
              marginTop: wp(2),
              width: wp(14),
              height: wp(5),
              borderRadius: wp(1.5),
            }}
          />
        </View>
      </View>
    </SkeletonPlaceholder>
  );
}
