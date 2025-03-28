import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Globalstyle from '../../../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Gap from '../../Gap';

export default function ModalPilihLabel({
  visible,
  onRequestClose,
  onPressAction,
}) {
  const [selectedOption, setSelectedOption] = useState('Semua Label');

  return (
    <Modal
      visible={visible}
      onRequestClose={onRequestClose}
      transparent
      animationType="fade">
      <Pressable style={styles.modalBackdrop} />
      <View style={styles.modalContainer}>
        <View style={styles.modalBackground}>
          <View
            style={{
              justifyContent: 'center',
              marginTop: hp(2.5),
              marginHorizontal: wp(4),
              marginBottom: hp(3),
              //   backgroundColor: 'red',
            }}>
            <Text
              style={[
                Globalstyle.text16700,
                styles.textBlack,
                {marginBottom: hp(3)},
              ]}>
              Cetak Label
            </Text>
            <TouchableOpacity
              onPress={() => setSelectedOption('Semua Label')}
              style={
                selectedOption === 'Semua Label'
                  ? styles.printOptionSelected
                  : styles.printOption
              }>
              <Text style={[Globalstyle.text12400, styles.textBlack]}>
                Cetak Semua Label
              </Text>
              <View
                style={
                  selectedOption === 'Semua Label'
                    ? styles.radioBtnSelected
                    : styles.radioBtn
                }>
                {selectedOption === 'Semua Label' && (
                  <View style={styles.radioBtnDotSelected} />
                )}
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setSelectedOption('Label Lokasi')}
              style={
                selectedOption === 'Label Lokasi'
                  ? styles.printOptionSelected
                  : styles.printOption
              }>
              <Text style={[Globalstyle.text12400, styles.textBlack]}>
                Cetak Label Lokasi
              </Text>
              <View
                style={
                  selectedOption === 'Label Lokasi'
                    ? styles.radioBtnSelected
                    : styles.radioBtn
                }>
                {selectedOption === 'Label Lokasi' && (
                  <View style={styles.radioBtnDotSelected} />
                )}
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setSelectedOption('Label Item')}
              style={
                selectedOption === 'Label Item'
                  ? styles.printOptionSelected
                  : styles.printOption
              }>
              <Text style={[Globalstyle.text12400, styles.textBlack]}>
                Cetak Label Item
              </Text>
              <View
                style={
                  selectedOption === 'Label Item'
                    ? styles.radioBtnSelected
                    : styles.radioBtn
                }>
                {selectedOption === 'Label Item' && (
                  <View style={styles.radioBtnDotSelected} />
                )}
              </View>
            </TouchableOpacity>
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginHorizontal: wp(9),
              //   backgroundColor: 'red',
              marginBottom: hp(2.5),
            }}>
            <TouchableOpacity
              onPress={onRequestClose}
              style={[
                styles.buttonContainer,
                {
                  backgroundColor: Globalstyle.whiteColor,
                  borderColor: Globalstyle.lightGreyColor,
                },
              ]}>
              <Text
                style={[
                  Globalstyle.text12400,
                  {color: Globalstyle.blackColor},
                ]}>
                Batal
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onPressAction(selectedOption)}
              style={styles.buttonContainer}>
              <Text
                style={[
                  Globalstyle.text12700,
                  {color: Globalstyle.whiteColor},
                ]}>
                Cetak
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  textBlack: {
    color: Globalstyle.blackColor,
  },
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
  buttonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Globalstyle.redColor,
    paddingVertical: hp(1.6),
    paddingHorizontal: wp(2.5),
    width: wp(25),
    borderRadius: wp(2),
    borderColor: Globalstyle.redColor,
    borderWidth: wp(0.25),
  },
  textBlack: {
    color: Globalstyle.blackColor,
  },
  modalBackground: {
    backgroundColor: Globalstyle.whiteColor,
    marginHorizontal: wp(10),
    borderRadius: wp(2),
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  modalBackdrop: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    backgroundColor: Globalstyle.backdropColor,
  },
});
