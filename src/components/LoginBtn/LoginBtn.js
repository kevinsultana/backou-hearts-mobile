import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';

export default function LoginBtn({title, onPress, disabled}) {
  return (
    <TouchableOpacity disabled={disabled} onPress={onPress}>
      <View style={styles.btnLogin}>
        <Text style={styles.textBtn}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btnLogin: {
    backgroundColor: Globalstyle.redColor,
    width: wp(90),
    height: hp(5.5),
    borderRadius: hp(1.5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  textBtn: {
    color: 'white',
    fontSize: hp(2),
    fontWeight: '700',
    fontFamily: 'Roboto',
  },
});
