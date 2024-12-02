import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {getFontFamily} from '../../../assets/fonts/helper';
import Globalstyle from '../../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function HeaderBar({onPress}) {
  return (
    <View
      style={{
        height: hp(7),
        backgroundColor: Globalstyle.redColor,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: wp(4),
      }}>
      <TouchableOpacity
        onPress={onPress}
        style={{backgroundColor: Globalstyle.redColor}}>
        <Icon name="arrow-left" size={hp(3)} color="white" />
      </TouchableOpacity>
      <Text
        style={{
          color: 'white',
          fontSize: hp(2),
          fontFamily: getFontFamily('Roboto', '700'),
          marginLeft: wp(3),
        }}>
        Packing Process
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({});
