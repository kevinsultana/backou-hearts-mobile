import {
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

export default function ModalFilterGudang({
  visible,
  onPressAction,
  onPressVisible,
  dataGudang,
  selectedWhCode,
}) {
  const [selectedWarehouse, setSelectedWarehouse] = useState(selectedWhCode);

  const targetIndex = dataGudang.findIndex(item => item.WHCode === 'RP000');

  if (targetIndex !== -1) {
    const [targetItem] = dataGudang.splice(targetIndex, 1);

    dataGudang.unshift(targetItem);
  }

  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      onRequestClose={onPressVisible}>
      <Pressable style={styles.modalBackdrop} onPress={onPressVisible} />
      <View style={{flex: 1}} />
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <Text style={[Globalstyle.text16700, styles.textBlack]}>Gudang</Text>
          <TouchableOpacity
            onPress={() => {
              setSelectedWarehouse(dataGudang[0].WHCode);
            }}>
            <Text style={[Globalstyle.text14400, styles.textRed]}>
              Reset Filter
            </Text>
          </TouchableOpacity>
        </View>
        <ScrollView>
          {dataGudang?.map((item, index) => (
            <View key={index} style={{marginHorizontal: wp(4)}}>
              <TouchableOpacity
                onPress={() => {
                  setSelectedWarehouse(item.WHCode);
                }}
                style={
                  selectedWarehouse === item.WHCode
                    ? styles.printOptionSelected
                    : styles.printOption
                }>
                <Text style={[Globalstyle.text12400, styles.textBlack]}>
                  {item.WHCode} - {item.WHCodeName}
                </Text>
                <View
                  style={
                    selectedWarehouse === item.WHCode
                      ? styles.radioBtnSelected
                      : styles.radioBtn
                  }>
                  {selectedWarehouse === item.WHCode && (
                    <View style={styles.radioBtnDotSelected} />
                  )}
                </View>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => {
              onPressAction(selectedWarehouse);
              onPressVisible();
            }}>
            <Text style={[Globalstyle.text16700, styles.textWhite]}>
              Terapkan
            </Text>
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
  printOption: {
    marginBottom: hp(2),
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: hp(0.25),
    paddingHorizontal: wp(1),
  },
  printOptionSelected: {
    marginBottom: hp(2),
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: hp(0.25),
    paddingHorizontal: wp(1),
    borderWidth: wp(0.25),
    borderRadius: wp(2),
    alignItems: 'center',
    borderColor: Globalstyle.redColor,
  },
  textWhite: {
    color: Globalstyle.whiteColor,
  },
  addButton: {
    backgroundColor: Globalstyle.redColor,
    paddingHorizontal: wp(35),
    paddingVertical: hp(1.6),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  buttonContainer: {
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(4),
    alignItems: 'center',
    backgroundColor: Globalstyle.whiteColor,
  },
  textRed: {
    color: Globalstyle.redColor,
  },
  textBlack: {
    color: Globalstyle.blackColor,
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
    // paddingBottom: hp(3),
    maxHeight: hp(60),
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: wp(4),
    alignItems: 'center',
    marginTop: hp(3),
    marginBottom: hp(1.5),
  },
});
