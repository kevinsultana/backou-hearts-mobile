import {View, Text} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function SkeletonLoaderTransactionName() {
  return (
    <SkeletonPlaceholder>
      <View style={{width: wp(70), height: wp(6), borderRadius: wp(1.5)}} />
    </SkeletonPlaceholder>
  );
}
