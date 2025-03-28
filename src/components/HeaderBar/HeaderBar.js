import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Globalstyle from '../../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function HeaderBar({
  onPress,
  title,
  printerVisible = false,
  onPressPrinter,
}) {
  return (
    <View style={styles.container}>
      <View style={{flexDirection: 'row', alignItems: 'center', flex: 1}}>
        <TouchableOpacity
          onPress={onPress}
          style={{backgroundColor: Globalstyle.redColor}}>
          <Icon name="arrow-left" size={hp(3)} color={Globalstyle.whiteColor} />
        </TouchableOpacity>
        <Text style={[styles.textTitle, Globalstyle.text16700]}>
          {title ? title : 'Packing Process'}
        </Text>
      </View>
      {printerVisible && (
        <TouchableOpacity onPress={onPressPrinter}>
          <Icon name="printer" size={hp(3)} color={Globalstyle.whiteColor} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  textTitle: {
    color: Globalstyle.whiteColor,
    marginLeft: wp(3),
  },
  container: {
    height: hp(7),
    backgroundColor: Globalstyle.redColor,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(4),
  },
});
