import {Pressable, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Globalstyle from '../../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function TopTabNav({selectedMenuTab, onPress}) {
  return (
    <View
      style={{
        justifyContent: 'space-between',
        flexDirection: 'row',
        borderTopWidth: wp(0.25),
        borderBottomWidth: wp(0.25),
        borderColor: Globalstyle.borderColor,
      }}>
      <Pressable onPress={() => onPress('Dashboard')}>
        <View
          style={
            selectedMenuTab === 'Dashboard'
              ? styles.topTabPick
              : styles.topTabPickInactive
          }>
          <Text
            style={
              selectedMenuTab === 'Dashboard'
                ? [Globalstyle.text12700, styles.textActive]
                : [Globalstyle.text12400, styles.textInactive]
            }>
            Dashboard
          </Text>
        </View>
      </Pressable>
      <Pressable onPress={() => onPress('Location Maintenance')}>
        <View
          style={
            selectedMenuTab === 'Location Maintenance'
              ? styles.topTabPick
              : styles.topTabPickInactive
          }>
          <Text
            style={
              selectedMenuTab === 'Location Maintenance'
                ? [Globalstyle.text12700, styles.textActive]
                : [Globalstyle.text12400, styles.textInactive]
            }>
            Location Maintenance
          </Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  textActive: {
    color: Globalstyle.blackColor,
  },
  textInactive: {
    color: Globalstyle.whiteColor,
  },
  topTabPickInactive: {
    backgroundColor: Globalstyle.redColor,
    width: wp(50),
    height: hp(5),
    alignItems: 'center',
    justifyContent: 'center',
  },
  topTabPick: {
    backgroundColor: Globalstyle.whiteColor,
    width: wp(50),
    height: hp(5),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp(2),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
