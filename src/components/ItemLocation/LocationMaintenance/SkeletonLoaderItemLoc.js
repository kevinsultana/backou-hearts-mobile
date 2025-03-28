import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function SkeletonLoaderItemLoc() {
  return (
    <SkeletonPlaceholder>
      <View style={styles.container1}>
        <View style={styles.container2}>
          <View style={{width: wp(45), height: wp(7)}} />
          <View style={{width: wp(30), height: wp(7)}} />
        </View>
        <View style={styles.container2}>
          <View style={{width: wp(55), height: wp(5)}} />
          <View style={{width: wp(15), height: wp(5)}} />
        </View>
        <View style={[styles.container2, {margin: 0, marginHorizontal: wp(2)}]}>
          <View style={{width: wp(55), height: wp(5)}} />
          <View style={{width: wp(15), height: wp(5)}} />
        </View>
        <View style={styles.container3}>
          <View style={{width: wp(10), height: wp(5), alignSelf: 'flex-end'}} />
          <View style={{width: wp(10), height: wp(5), alignSelf: 'flex-end'}} />
        </View>
      </View>
      <View style={styles.container1}>
        <View style={styles.container2}>
          <View style={{width: wp(45), height: wp(7)}} />
          <View style={{width: wp(30), height: wp(7)}} />
        </View>
        <View style={styles.container2}>
          <View style={{width: wp(55), height: wp(5)}} />
          <View style={{width: wp(15), height: wp(5)}} />
        </View>
        <View style={[styles.container2, {margin: 0, marginHorizontal: wp(2)}]}>
          <View style={{width: wp(55), height: wp(5)}} />
          <View style={{width: wp(15), height: wp(5)}} />
        </View>
        <View style={styles.container3}>
          <View style={{width: wp(10), height: wp(5), alignSelf: 'flex-end'}} />
          <View style={{width: wp(10), height: wp(5), alignSelf: 'flex-end'}} />
        </View>
      </View>
      <View style={styles.container1}>
        <View style={styles.container2}>
          <View style={{width: wp(45), height: wp(7)}} />
          <View style={{width: wp(30), height: wp(7)}} />
        </View>
        <View style={styles.container2}>
          <View style={{width: wp(55), height: wp(5)}} />
          <View style={{width: wp(15), height: wp(5)}} />
        </View>
        <View style={[styles.container2, {margin: 0, marginHorizontal: wp(2)}]}>
          <View style={{width: wp(55), height: wp(5)}} />
          <View style={{width: wp(15), height: wp(5)}} />
        </View>
        <View style={styles.container3}>
          <View style={{width: wp(10), height: wp(5), alignSelf: 'flex-end'}} />
          <View style={{width: wp(10), height: wp(5), alignSelf: 'flex-end'}} />
        </View>
      </View>
      <View style={styles.container1}>
        <View style={styles.container2}>
          <View style={{width: wp(45), height: wp(7)}} />
          <View style={{width: wp(30), height: wp(7)}} />
        </View>
        <View style={styles.container2}>
          <View style={{width: wp(55), height: wp(5)}} />
          <View style={{width: wp(15), height: wp(5)}} />
        </View>
        <View style={[styles.container2, {margin: 0, marginHorizontal: wp(2)}]}>
          <View style={{width: wp(55), height: wp(5)}} />
          <View style={{width: wp(15), height: wp(5)}} />
        </View>
        <View style={styles.container3}>
          <View style={{width: wp(10), height: wp(5), alignSelf: 'flex-end'}} />
          <View style={{width: wp(10), height: wp(5), alignSelf: 'flex-end'}} />
        </View>
      </View>
      <View style={styles.container1}>
        <View style={styles.container2}>
          <View style={{width: wp(45), height: wp(7)}} />
          <View style={{width: wp(30), height: wp(7)}} />
        </View>
        <View style={styles.container2}>
          <View style={{width: wp(55), height: wp(5)}} />
          <View style={{width: wp(15), height: wp(5)}} />
        </View>
        <View style={[styles.container2, {margin: 0, marginHorizontal: wp(2)}]}>
          <View style={{width: wp(55), height: wp(5)}} />
          <View style={{width: wp(15), height: wp(5)}} />
        </View>
        <View style={styles.container3}>
          <View style={{width: wp(10), height: wp(5), alignSelf: 'flex-end'}} />
          <View style={{width: wp(10), height: wp(5), alignSelf: 'flex-end'}} />
        </View>
      </View>
    </SkeletonPlaceholder>
  );
}

const styles = StyleSheet.create({
  container3: {
    margin: wp(2),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'flex-end',
    width: wp(25),
  },
  container2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: wp(2),
  },
  container1: {
    borderWidth: 2,
    borderRadius: wp(2),
    marginBottom: wp(4),
  },
});
