import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {getFontFamily} from '../../../assets/fonts/helper';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function TextHeader({type, title, color = 'black'}) {
  const styleToApply = () => {
    switch (type) {
      case 1:
        return styles.textHeader1;
      case 2:
        return styles.textHeader2;
      case 3:
        return styles.text3;
      case 4:
        return styles.text4;
      default:
        return styles.textHeader1;
    }
  };
  return <Text style={[styleToApply(), {color: color}]}>{title}</Text>;
}

const styles = StyleSheet.create({
  textHeader1: {
    fontSize: hp(2),
    fontFamily: getFontFamily('Roboto', '700'),
  },
  textHeader2: {
    fontSize: hp(1.6),
    fontFamily: getFontFamily('Roboto', '400'),
  },
});
