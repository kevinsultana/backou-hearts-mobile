import {View} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

export default function SkeletonLoaderModalSO() {
  return (
    <SkeletonPlaceholder enabled backgroundColor="#f2f2f2">
      <View>
        <View
          style={{
            flexDirection: 'row',
            gap: wp(2),
          }}>
          <View style={{width: wp(12), height: wp(4)}} />
        </View>
      </View>
    </SkeletonPlaceholder>
  );
}
