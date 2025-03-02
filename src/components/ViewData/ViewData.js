import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';

export default function ViewData({title, value, flex = 1}) {
  return (
    <View style={{flex: flex}}>
      <Text style={[Globalstyle.text12400, styles.textBlack]}>{title}</Text>
      <View style={{marginTop: wp(2)}} />
      <Text style={[Globalstyle.text12700, styles.textBlack]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  textBlack: {
    color: Globalstyle.blackColor,
  },
});
