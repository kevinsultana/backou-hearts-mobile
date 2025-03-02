import {StyleSheet, View} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function SkeletonLoaderSplashScreen() {
  return (
    <SkeletonPlaceholder>
      <View>
        <View style={styles.container} />
        <View style={styles.view1} />
        <View style={styles.view2} />
        <View style={styles.view3} />
        <View style={styles.view2} />
        <View style={styles.view4} />
        <View style={styles.view5} />
        <View style={styles.view6} />
        <View style={styles.view7} />
      </View>
    </SkeletonPlaceholder>
  );
}

const styles = StyleSheet.create({
  view7: {
    marginTop: wp(3),
    width: wp(56),
    height: wp(3),
    borderRadius: wp(1),
    alignSelf: 'center',
  },
  view6: {
    marginTop: wp(32),
    width: wp(10),
    height: wp(10),
    borderRadius: wp(1),
    alignSelf: 'center',
  },
  view5: {
    marginTop: wp(16),
    width: wp(90),
    height: wp(10),
    borderRadius: wp(3),
    marginHorizontal: wp(4),
  },
  view4: {
    marginTop: wp(4),
    width: wp(20),
    height: wp(5),
    borderRadius: wp(1),
    alignSelf: 'flex-end',
    marginHorizontal: wp(6),
  },
  view3: {
    marginTop: wp(4),
    marginHorizontal: wp(4),
    width: wp(20),
    height: wp(5),
    borderRadius: wp(1),
  },
  view2: {
    marginTop: wp(2),
    marginHorizontal: wp(4),
    width: wp(90),
    height: wp(10),
    borderRadius: wp(1),
  },
  view1: {
    marginHorizontal: wp(4),
    width: wp(20),
    height: wp(5),
    borderRadius: wp(1),
  },
  container: {
    marginTop: wp(23),
    marginBottom: wp(21),
    marginHorizontal: wp(35),
    width: wp(29),
    height: wp(31),
    borderRadius: wp(4),
  },
});
