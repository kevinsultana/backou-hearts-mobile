import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import LogoHino from '../LogoHino';
import Globalstyle from '../../style/globalstyle';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

export default function BottomLogo() {
  return (
    <View style={styles.container}>
      <LogoHino />
      <Text style={[styles.text, Globalstyle.text10400]}>
        Copyright 2020 HINO HEART. All Rights Reserved
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {alignItems: 'center'},
  text: {
    color: Globalstyle.greyColor,
    marginTop: hp(2.5),
  },
});
