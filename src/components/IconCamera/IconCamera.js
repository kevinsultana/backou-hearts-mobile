import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Globalstyle from '../../style/globalstyle';

export default function IconCamera({onPress}) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Icon name="qrcode-scan" size={24} color={Globalstyle.greyColor} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({});
