import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function SkeletonLoaderDashboard() {
  return (
    <SkeletonPlaceholder>
      <View style={styles.container1}>
        <View style={styles.detailData} />
        <View style={styles.detailData} />
      </View>
      <View style={styles.text} />
      <View style={styles.container1}>
        <View style={styles.detailData} />
        <View style={styles.detailData} />
      </View>
      <View style={styles.container1}>
        <View style={styles.detailData} />
        <View style={styles.detailData} />
      </View>
      <View style={styles.container1}>
        <View style={styles.detailData} />
        <View style={styles.detailData} />
      </View>
    </SkeletonPlaceholder>
  );
}
const styles = StyleSheet.create({
  text: {
    width: wp(30),
    height: wp(5),
    borderRadius: wp(1.5),
    marginTop: wp(4),
  },
  detailData: {
    width: wp(45),
    height: wp(45),
    borderRadius: wp(1.5),
  },
  container1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: wp(4),
  },
});
