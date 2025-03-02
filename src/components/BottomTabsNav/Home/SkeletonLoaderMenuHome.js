import {View, StyleSheet} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

export default function SkeletonLoaderMenuHome() {
  return (
    <SkeletonPlaceholder>
      <View style={styles.container}>
        <View>
          <View style={styles.viewIcon} />
          <View style={styles.viewIconDesc} />
        </View>
        <View>
          <View style={styles.viewIcon} />
          <View style={styles.viewIconDesc} />
        </View>
        <View>
          <View style={styles.viewIcon} />
          <View style={styles.viewIconDesc} />
        </View>
        <View>
          <View style={styles.viewIcon} />
          <View style={styles.viewIconDesc} />
        </View>
      </View>
    </SkeletonPlaceholder>
  );
}

const styles = StyleSheet.create({
  viewIconDesc: {
    marginTop: wp(2),
    width: wp(14),
    height: wp(5),
    borderRadius: wp(1.5),
  },
  viewIcon: {
    width: wp(14),
    height: wp(14),
    borderRadius: wp(1.5),
  },
  container: {
    marginHorizontal: wp(6),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp(3),
  },
});
