import {StyleSheet, TouchableOpacity, View} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/Octicons';
import Globalstyle from '../../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function IconFilter({onPress}) {
  return (
    <View>
      <TouchableOpacity
        // style={{transform: [{rotate: '90deg'}]}}
        onPress={onPress}>
        <View style={{transform: [{rotate: '90deg'}]}}>
          <Icon
            name="arrow-switch"
            size={hp(3)}
            color={Globalstyle.greyColor}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({});
