import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useContext} from 'react';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../../style/globalstyle';
import {GlobalContext} from '../../../context/GlobalContext';

export default function BottomActionLocation({data, btnCetakLabel, btnAction}) {
  // console.log(JSON.stringify(data, null, 2));
  const isValidPrint = data?.ItemName !== '';

  const {userPrivilege} = useContext(GlobalContext);

  const privilegeItemLocation = (userPrivilege?.menus || []).find(
    menu => menu.menu_name === 'Item Location',
  );
  // console.log(isValidPrint);
  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: `${
            privilegeItemLocation?.allow_update === false
              ? 'center'
              : 'space-between'
          }`,
        }}>
        <TouchableOpacity
          style={styles.cetakLabelActive}
          onPress={btnCetakLabel}>
          <Text style={[Globalstyle.text14400, {color: Globalstyle.redColor}]}>
            Cetak Label
          </Text>
        </TouchableOpacity>
        {privilegeItemLocation?.allow_update === false ? null : (
          <TouchableOpacity onPress={btnAction} style={styles.pindahItemBtn}>
            <Text
              style={[Globalstyle.text14700, {color: Globalstyle.whiteColor}]}>
              {!isValidPrint ? 'Tambahkan Item' : 'Pindahkan Item'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pindahItemBtn: {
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
  cetakLabelInactive: {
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
  cetakLabelActive: {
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
