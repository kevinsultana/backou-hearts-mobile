import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import {Checkbox} from 'react-native-paper';
import Globalstyle from '../../style/globalstyle';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function BottomAction({
  onPress,
  checkBox,
  textTotal,
  totalChecked,
  selectAll,
  onSelectAll,
  backBtn,
  onPressBackBtn,
  textAction,
  Arrow,
}) {
  const [checked, setChecked] = useState(false);
  return (
    <View>
      <View style={styles.container}>
        {checkBox && (
          <View style={styles.checkBoxContainer}>
            <Checkbox
              color={Globalstyle.redColor}
              status={selectAll ? 'checked' : 'unchecked'}
              onPress={onSelectAll}
            />
            <Text>Pilih Semua</Text>
          </View>
        )}
        {textTotal && (
          <View style={{marginLeft: 35}}>
            <Text style={styles.textTotal}>{totalChecked} PL</Text>
          </View>
        )}
        {backBtn && (
          <View>
            <TouchableOpacity onPress={onPressBackBtn}>
              <View
                style={{
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  borderWidth: 1,
                  borderRadius: 12,
                  borderColor: Globalstyle.redColor,
                }}>
                <Text
                  style={{paddingHorizontal: 18, color: Globalstyle.redColor}}>
                  Back
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        )}
        <View style={{flex: 1}}>
          <TouchableOpacity
            disabled={totalChecked === 0}
            onPress={onPress}
            style={
              totalChecked === 0 ? styles.btnNextDisabled : styles.btnNext
            }>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: 44,
                paddingVertical: 14,
              }}>
              <Text
                style={{
                  color: 'white',
                  fontSize: 14,
                  fontWeight: '700',
                  fontFamily: 'Roboto',
                }}>
                {textAction}
              </Text>
            </View>
            {Arrow && (
              <View style={{paddingRight: 16}}>
                <Icon name="chevron-right" size={20} color="white" />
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
    borderRadius: 12,
    justifyContent: 'center',
    marginLeft: 16,
  },
  btnNext: {
    backgroundColor: Globalstyle.redColor,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    justifyContent: 'center',
    marginLeft: 16,
  },
  textTotal: {
    fontSize: 16,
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
