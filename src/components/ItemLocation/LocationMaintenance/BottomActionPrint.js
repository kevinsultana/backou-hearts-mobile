import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../../style/globalstyle';
export default function BottomActionPrint({
  printDisabled,
  onPressAction,
  onPressBack,
  backTitle = 'Batal',
  actionTitle = 'Cetak',
}) {
  // console.log(printDisabled);
  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
        <TouchableOpacity onPress={onPressBack} style={styles.cancelBtnActive}>
          <Text style={(Globalstyle.text14400, {color: Globalstyle.redColor})}>
            {backTitle}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          disabled={!printDisabled}
          onPress={onPressAction}
          style={printDisabled ? styles.simpanBtn : styles.simpanBtnInactive}>
          <Text
            style={[Globalstyle.text14700, {color: Globalstyle.whiteColor}]}>
            {actionTitle}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  simpanBtnInactive: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Globalstyle.lightGreyColor,
    paddingVertical: hp(1.6),
    paddingHorizontal: wp(2.5),
    width: wp(60.5),
    height: hp(6),
    borderRadius: wp(2),
    borderColor: Globalstyle.lightGreyColor,
    borderWidth: wp(0.25),
  },
  simpanBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Globalstyle.redColor,
    paddingVertical: hp(1.6),
    paddingHorizontal: wp(2.5),
    width: wp(60.5),
    height: hp(6),
    borderRadius: wp(2),
    borderColor: Globalstyle.redColor,
    borderWidth: wp(0.25),
  },
  container: {
    paddingVertical: hp(1.7),
    paddingHorizontal: wp(4),
    elevation: 5,
    backgroundColor: Globalstyle.whiteColor,
  },
  scanBtnInactive: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Globalstyle.lightGreyColor,
    paddingVertical: hp(1.6),
    paddingHorizontal: wp(2.5),
    width: wp(25),
    borderRadius: wp(2),
    borderColor: Globalstyle.lightGreyColor,
    borderWidth: wp(0.25),
  },
  cancelBtnActive: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Globalstyle.whiteColor,
    paddingVertical: hp(1.6),
    paddingHorizontal: wp(2.5),
    width: wp(25),
    height: hp(6),
    borderRadius: wp(2),
    borderColor: Globalstyle.redColor,
    borderWidth: wp(0.25),
  },
});
