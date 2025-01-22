import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Globalstyle from '../../style/globalstyle';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function KonsolidasiItemPacking({onPress, disabled}) {
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={onPress}
      style={disabled ? styles.containerDisabled : styles.container}>
      <View style={{flex: 1}}>
        <Text style={disabled ? styles.textDisabled : styles.text}>
          Konsolidasi Item Packing
        </Text>
      </View>
      <Icon
        name="plus-circle"
        size={wp(5)}
        color={disabled ? Globalstyle.lightGreyColor : Globalstyle.redColor}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  textDisabled: {
    fontSize: wp(3),
    fontWeight: '400',
    color: Globalstyle.placeholderTextColor,
    fontFamily: 'Roboto',
  },
  text: {
    fontSize: wp(3),
    fontWeight: '400',
    color: Globalstyle.redColor,
    fontFamily: 'Roboto',
  },
  containerDisabled: {
    borderWidth: wp(0.25),
    padding: wp(2),
    borderRadius: wp(2),
    borderColor: Globalstyle.lightGreyColor,
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    borderWidth: wp(0.25),
    padding: wp(2),
    borderRadius: wp(2),
    borderColor: Globalstyle.redColor,
    flexDirection: 'row',
    alignItems: 'center',
  },
});
