import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Globalstyle from '../../style/globalstyle';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function KonsolidasiItemPacking({onPress}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        borderWidth: wp(0.25),
        padding: wp(2),
        borderRadius: wp(2),
        borderColor: Globalstyle.redColor,
        flexDirection: 'row',
        alignItems: 'center',
      }}>
      <View style={{flex: 1}}>
        <Text
          style={{
            fontSize: wp(3),
            fontWeight: '400',
            color: Globalstyle.redColor,
            fontFamily: 'Roboto',
          }}>
          Konsolidasi Item Packing
        </Text>
      </View>
      <Icon name="plus-circle" size={wp(5)} color={Globalstyle.redColor} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({});
