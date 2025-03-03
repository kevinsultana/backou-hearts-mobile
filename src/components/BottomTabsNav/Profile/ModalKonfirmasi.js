import {
  ActivityIndicator,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Globalstyle from '../../../style/globalstyle';

export default function ModalKonfirmasi({
  visible,
  onPressVisible,
  onPressConfirm,
  message,
  actionBtnTitle,
  loadingAPI,
}) {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onPressVisible}>
      <Pressable style={styles.modalBackdrop} />
      <View style={styles.modalContainer}>
        <View style={styles.modalBackground}>
          <View style={styles.modalTitle}>
            <Text style={[Globalstyle.text16700, styles.textTitle]}>
              Konfirmasi
            </Text>
            <Text style={[Globalstyle.text14400, styles.textMessage]}>
              {message}
            </Text>
          </View>
          <View style={styles.containerActionBtn}>
            <TouchableOpacity onPress={onPressVisible} style={styles.btnNo}>
              <Text style={[Globalstyle.text12400, styles.textBlack]}>
                Tidak
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onPressConfirm} style={styles.btnYes}>
              {loadingAPI ? (
                <ActivityIndicator
                  size="small"
                  color="white"
                  style={{paddingHorizontal: wp(4)}}
                />
              ) : (
                <Text style={[Globalstyle.text12400, styles.textWhite]}>
                  {actionBtnTitle}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  textWhite: {
    color: Globalstyle.whiteColor,
  },
  textBlack: {
    color: Globalstyle.blackColor,
  },
  containerActionBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: wp(10),
    marginBottom: wp(5),
  },
  textMessage: {
    marginHorizontal: wp(4),
    textAlign: 'center',
    color: Globalstyle.blackColor,
  },
  textTitle: {
    marginBottom: wp(6),
    marginHorizontal: wp(4),
    textAlign: 'center',
    color: Globalstyle.blackColor,
  },
  modalTitle: {
    marginTop: wp(5),
    marginHorizontal: wp(4),
    marginBottom: wp(6),
  },
  modalBackground: {
    backgroundColor: Globalstyle.whiteColor,
    marginHorizontal: wp(10),
    borderRadius: wp(2),
  },
  btnYes: {
    paddingVertical: wp(3),
    borderRadius: wp(2),
    backgroundColor: Globalstyle.redColor,
    paddingHorizontal: wp(4),
  },
  btnNo: {
    borderWidth: wp(0.25),
    paddingVertical: wp(3),
    borderRadius: wp(2),
    paddingHorizontal: wp(8),
    borderColor: Globalstyle.borderColor,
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
