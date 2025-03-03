import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../../style/globalstyle';

export default function MenuNavigation({icon, title, onPress, disabled}) {
  return (
    <TouchableOpacity
      style={{width: wp(14)}}
      onPress={onPress}
      disabled={disabled}>
      <View style={styles.Icon}>
        <Icon name={icon} size={hp(4)} color="black" />
      </View>
      <View style={{marginTop: wp(3)}}>
        <Text style={[Globalstyle.text12400, styles.text]}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  text: {
    textAlign: 'center',
    color: Globalstyle.blackColor,
  },
  Icon: {
    width: hp(7),
    height: hp(7),
    borderRadius: 8,
    backgroundColor: '#EFEFEF',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
});
