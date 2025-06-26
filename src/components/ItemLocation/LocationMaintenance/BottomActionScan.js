import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../../style/globalstyle';

export default function BottomActionScan({
  data,
  onPressScan,
  onPressSimpan,
  loading,
  disabled,
}) {
  // console.log(JSON.stringify(data, null, 2));

  const scanBtn = data?.ItemName === '';

  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
        <TouchableOpacity
          onPress={onPressScan}
          disabled={loading}
          style={loading ? styles.scanBtnInactive : styles.scanBtnActive}>
          <Text
            style={
              (Globalstyle.text14400,
              {
                color: loading ? Globalstyle.whiteColor : Globalstyle.redColor,
              })
            }>
            {scanBtn ? 'Scan Barcode Item' : 'Scan Qr Location'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          disabled={disabled}
          onPress={onPressSimpan}
          style={disabled ? styles.simpanBtnInactive : styles.simpanBtn}>
          <Text
            style={[Globalstyle.text14700, {color: Globalstyle.whiteColor}]}>
            Simpan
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
    width: wp(42.5),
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
    width: wp(42.5),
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
    width: wp(42.5),
    borderRadius: wp(2),
    borderColor: Globalstyle.lightGreyColor,
    borderWidth: wp(0.25),
  },
  scanBtnActive: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Globalstyle.whiteColor,
    paddingVertical: hp(1.6),
    paddingHorizontal: wp(2.5),
    width: wp(42.5),
    borderRadius: wp(2),
    borderColor: Globalstyle.redColor,
    borderWidth: wp(0.25),
  },
});
