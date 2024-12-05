import {TouchableOpacity, View} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/Octicons';
import Globalstyle from '../../style/globalstyle';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function IconFilter({onPress}) {
  return (
    <View>
      <TouchableOpacity
        // style={{transform: [{rotate: '90deg'}]}}
        onPress={onPress}>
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
