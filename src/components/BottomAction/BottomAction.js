import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import {Checkbox} from 'react-native-paper';
import Globalstyle from '../../style/globalstyle';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function BottomAction({
  onPress,
  checkBox,
  textTotal,
  totalChecked,
  // selectAll,
  // onSelectAll,
  backBtn,
  backBtnTitle = 'Back',
  onPressBackBtn,
  textAction,
  Arrow,
  disabled,
}) {
  const [checked, setChecked] = useState(false);
  return (
    <View>
      <View style={styles.container}>
        {checkBox && (
          <View style={styles.checkBoxContainer}>
            {/* <Checkbox
              color={Globalstyle.redColor}
              status={selectAll ? 'checked' : 'unchecked'}
              onPress={onSelectAll}
            /> */}
            <Text
              style={{
                fontSize: wp(3),
                fontWeight: '600',
                fontFamily: 'Roboto',
                color: Globalstyle.blackColor,
                marginLeft: wp(1),
              }}>
              Picking List yang di Pilih
            </Text>
          </View>
        )}
        {textTotal && (
          <View style={{marginLeft: wp(4)}}>
            <Text style={styles.textTotal}>{totalChecked} PL</Text>
          </View>
        )}
        {backBtn && (
          <View>
            <TouchableOpacity onPress={onPressBackBtn}>
              <View
                style={{
                  paddingHorizontal: wp(4),
                  paddingVertical: wp(3),
                  borderWidth: 1,
                  borderRadius: wp(3),
                  borderColor: Globalstyle.redColor,
                  // alignContent: 'center',
                }}>
                <Text
                  style={{
                    fontSize: wp(3),
                    paddingHorizontal: wp(4.5),
                    color: Globalstyle.redColor,
                    fontFamily: 'Roboto',
                  }}>
                  {backBtnTitle}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        )}
        <View style={{flex: 1}}>
          <TouchableOpacity
            disabled={totalChecked === 0 || disabled === true}
            onPress={onPress}
            style={
              totalChecked === 0 || disabled === true
                ? styles.btnNextDisabled
                : styles.btnNext
            }>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: wp(10),
              }}>
              <Text
                style={{
                  color: 'white',
                  fontSize: wp(3),
                  fontWeight: '700',
                  fontFamily: 'Roboto',
                }}>
                {textAction}
              </Text>
            </View>
            {Arrow && (
              <View style={{paddingRight: wp(4)}}>
                <Icon name="chevron-right" size={wp(5)} color="white" />
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  btnNextDisabled: {
    backgroundColor: Globalstyle.lightGreyColor,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: wp(3),
    justifyContent: 'center',
    marginLeft: wp(4),
    paddingVertical: wp(3),
  },
  btnNext: {
    backgroundColor: Globalstyle.redColor,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: wp(3),
    justifyContent: 'center',
    marginLeft: wp(4),
    paddingVertical: wp(3),
  },
  textTotal: {
    fontSize: wp(4),
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: 'black',
  },
  checkBoxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
