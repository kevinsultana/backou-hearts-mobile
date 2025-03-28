import {TouchableOpacity, View} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/Octicons';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Globalstyle from '../../../style/globalstyle';

export default function IconSort({onPress, disabled}) {
  return (
    <View>
      <TouchableOpacity disabled={disabled} onPress={onPress}>
        <View style={{transform: [{rotate: '90deg'}]}}>
          <Icon
            name="arrow-switch"
            size={wp(6)}
            color={Globalstyle.greyColor}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
}
