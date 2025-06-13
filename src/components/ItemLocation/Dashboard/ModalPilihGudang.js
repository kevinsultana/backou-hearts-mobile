import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import Globalstyle from '../../../style/globalstyle';

export default function ModalPilihGudang({
  visible,
  onPressVisible,
  dataGudang,
  onPressAction,
  stateActive,
}) {
  const [sortField, setSortField] = useState(stateActive);

  dataGudang.sort((a, b) => {
    if (a.WarehouseCode === 'RP000' && b.WarehouseCode !== 'RP000') {
      return -1;
    }
    if (a.WarehouseCode !== 'RP000' && b.WarehouseCode === 'RP000') {
      return 1;
    }
  });

  return (
    <Modal
      transparent
      visible={visible}
      onRequestClose={onPressVisible}
      animationType="slide">
      <Pressable style={styles.modalBackdrop} onPress={onPressVisible} />
      <View style={{flex: 1}} />
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>Gudang</Text>
          <TouchableOpacity
            onPress={() => {
              setSortField(`${dataGudang[0].WarehouseCode}`);
            }}>
            <Text style={styles.resetText}>Reset Filter</Text>
          </TouchableOpacity>
        </View>

        {/* list gudang*/}
        <View style={{marginHorizontal: wp(4), marginBottom: hp(2)}}>
          <ScrollView style={{maxHeight: hp(40)}}>
            {dataGudang.length === 0 && (
              <ActivityIndicator size={'large'} color={Globalstyle.redColor} />
            )}
            {dataGudang.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setSortField(item.WarehouseCode)}
                style={{
                  paddingVertical: hp(1),
                  paddingHorizontal: wp(1),
                  borderWidth: sortField === item.WarehouseCode ? wp(0.25) : 0,
                  borderColor: Globalstyle.redColor,
                  borderRadius: wp(2),
                }}>
                <View style={styles.viewTextSort}>
                  <Text style={styles.textSort}>
                    {item.WarehouseCode} - {item.WarehouseName}
                  </Text>
                  <View
                    style={
                      sortField === item.WarehouseCode
                        ? styles.radioBtnSelected
                        : styles.radioBtn
                    }>
                    {sortField === item.WarehouseCode && (
                      <View style={styles.radioBtnDotSelected} />
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Add Filter Button */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => {
              onPressAction(sortField);
              onPressVisible();
            }}>
            <Text style={styles.addButtonText}>Terapkan</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  radioBtnDotSelected: {
    padding: wp(1),
    backgroundColor: Globalstyle.redColor,
    borderRadius: 10,
  },
  radioBtnSelected: {
    width: wp(4),
    height: wp(4),
    borderWidth: 1,
    borderRadius: 20,
    borderColor: Globalstyle.redColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioBtn: {
    width: wp(4),
    height: wp(4),
    borderWidth: 1,
    borderRadius: 20,
    borderColor: Globalstyle.greyColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewTextSort: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textSort: {
    fontWeight: '400',
    color: 'black',
    fontSize: wp(3),
    fontFamily: 'Roboto',
    maxWidth: wp(85),
  },
  modalBackdrop: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    backgroundColor: '#00000066',
  },
  modalContainer: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: hp(3),
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: wp(4),
    alignItems: 'center',
    marginTop: hp(3),
    marginBottom: hp(1.5),
  },
  modalTitle: {
    fontWeight: '700',
    fontSize: hp(2.5),
    fontFamily: 'Roboto',
    color: 'black',
  },
  resetText: {
    color: Globalstyle.redColor,
    fontSize: hp(2),
    fontFamily: 'Roboto',
  },
  buttonContainer: {
    // marginVertical: hp(1),
    marginHorizontal: wp(4),
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: Globalstyle.redColor,
    paddingHorizontal: wp(35),
    paddingVertical: hp(1.6),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  addButtonText: {
    color: 'white',
    fontSize: hp(2),
    fontWeight: '700',
    fontFamily: 'Roboto',
  },
});
