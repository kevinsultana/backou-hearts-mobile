import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Gap from '../Gap';
import Globalstyle from '../../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function PackingBtn({onPress}) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: wp(3),
          paddingVertical: hp(2),
          backgroundColor: Globalstyle.redColor,
          borderRadius: wp(6),
        }}>
        <Icon name="plus" size={hp(2.2)} color={'white'} />
        <Gap width={wp(1)} />
        <Text
          style={{
            color: 'white',
            fontSize: hp(1.8),
            fontFamily: 'Roboto',
            fontWeight: '700',
          }}>
          Buat Packing
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({});
