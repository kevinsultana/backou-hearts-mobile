import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Globalstyle from '../../style/globalstyle';

export default function KonsolidasiItemPacking({onPress}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        borderWidth: 1,
        padding: 8,
        borderRadius: 8,
        borderColor: Globalstyle.redColor,
        flexDirection: 'row',
        alignItems: 'center',
      }}>
      <View style={{flex: 1}}>
        <Text
          style={{
            fontSize: 12,
            fontWeight: '400',
            color: Globalstyle.redColor,
            fontFamily: 'Roboto',
          }}>
          Konsoldasi Item Packing
        </Text>
      </View>
      <Icon name="plus-circle" size={22} color={Globalstyle.redColor} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({});
