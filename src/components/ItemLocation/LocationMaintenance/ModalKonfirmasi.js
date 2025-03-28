import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import Globalstyle from '../../../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Gap from '../../Gap';

export default function ModalKonfirmasi({
  visible,
  onRequestClose,
  onPressAction,
  text = 'Apakah anda ingin menghapus Item pada lokasi ini?',
  actionBtnTitle = 'Ya, Hapus',
}) {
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
              alignItems: 'center',
              marginTop: hp(2.5),
              marginHorizontal: wp(4),
              marginBottom: hp(3),
              //   backgroundColor: 'red',
            }}>
            <Text style={[Globalstyle.text16700, styles.textBlack]}>
              Konfirmasi
            </Text>
            <Gap height={hp(3)} />
            <Text
              style={[
                Globalstyle.text12400,
                styles.textBlack,
                {maxWidth: wp(50), textAlign: 'center'},
              ]}>
              {text}
            </Text>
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
              onPress={onPressAction}
              style={styles.buttonContainer}>
              <Text
                style={[
                  Globalstyle.text12700,
                  {color: Globalstyle.whiteColor},
                ]}>
                {actionBtnTitle}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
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
