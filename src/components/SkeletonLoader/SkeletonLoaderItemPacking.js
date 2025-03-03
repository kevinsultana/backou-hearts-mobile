import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function SkeletonLoaderItemPacking() {
  return (
    <SkeletonPlaceholder>
      <View style={styles.view1}>
        <View style={styles.view2} />
        <View style={styles.view3}>
          <View style={styles.view4} />
          <View style={styles.view5} />
        </View>
      </View>
      <View style={styles.view6} />
      <View style={styles.view1}>
        <View style={styles.view2} />
        <View style={styles.view3}>
          <View style={styles.view4} />
          <View style={styles.view5} />
        </View>
      </View>
      <View style={styles.view6} />
      <View style={styles.view1}>
        <View style={styles.view2} />
        <View style={styles.view3}>
          <View style={styles.view4} />
          <View style={styles.view5} />
        </View>
      </View>
      <View style={styles.view6} />
    </SkeletonPlaceholder>
  );
}

const styles = StyleSheet.create({
  view6: {
    marginTop: wp(2),
    marginHorizontal: wp(5),
    width: wp(90),
    height: wp(0.25),
  },
  view5: {
    width: wp(15),
    height: wp(5),
  },
  view4: {
    width: wp(45),
    height: wp(5),
  },
  view3: {
    marginTop: wp(1),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  view2: {
    width: wp(20),
    height: wp(5),
  },
  view1: {
    borderRadius: wp(2),
    marginHorizontal: wp(5),
  },
});
