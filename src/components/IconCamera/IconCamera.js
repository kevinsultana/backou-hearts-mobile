import {TouchableOpacity} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Globalstyle from '../../style/globalstyle';
import {widthPercentageToDP} from 'react-native-responsive-screen';

export default function IconCamera({onPress}) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Icon
        name="qrcode-scan"
        size={widthPercentageToDP(6)}
        color={Globalstyle.greyColor}
      />
    </TouchableOpacity>
  );
}
