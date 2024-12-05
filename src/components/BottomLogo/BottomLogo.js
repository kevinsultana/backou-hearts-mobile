import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import LogoHino from '../LogoHino';
import Globalstyle from '../../style/globalstyle';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';

export default function BottomLogo() {
  return (
    <View style={{alignItems: 'center'}}>
      <LogoHino />
      <Text style={styles.text}>
        Copyright 2020 HINO HEART. All Rights Reserved
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: heightPercentageToDP(1.2),
    fontWeight: '400',
    fontFamily: 'Roboto',
    color: Globalstyle.greyColor,
    marginTop: heightPercentageToDP(2.5),
  },
});
