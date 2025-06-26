import {View} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

export default function SkeletonLoaderProgressBar() {
  return (
    <SkeletonPlaceholder enabled backgroundColor="#f2f2f2">
      <View>
        <View
          style={{
            marginTop: wp(2),
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <View style={{width: wp(25), height: wp(4)}} />
          <View style={{width: wp(15), height: wp(4)}} />
        </View>
        <View style={{marginTop: hp(1)}}>
          <View style={{width: wp(92), height: wp(3), borderRadius: wp(2)}} />
        </View>
      </View>
    </SkeletonPlaceholder>
  );
}
