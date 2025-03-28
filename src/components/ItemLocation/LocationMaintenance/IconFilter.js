import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import Globalstyle from '../../../style/globalstyle';
import Icon from 'react-native-vector-icons/Ionicons';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function IconFilter({disabled, onPress}) {
  return (
    <TouchableOpacity disabled={disabled} onPress={onPress}>
      <View>
        <Icon
          name="options-outline"
          size={wp(6)}
          color={Globalstyle.greyColor}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({});
