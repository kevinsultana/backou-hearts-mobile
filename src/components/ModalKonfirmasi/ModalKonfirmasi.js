import {
  ActivityIndicator,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Globalstyle from '../../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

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
        <View
          style={{
            backgroundColor: 'white',
            marginHorizontal: wp(10),
            borderRadius: wp(2),
          }}>
          <View
            style={{
              marginTop: wp(5),
              marginHorizontal: wp(4),
              marginBottom: wp(6),
            }}>
            <Text
              style={{
                marginBottom: wp(6),
                marginHorizontal: wp(4),
                textAlign: 'center',
                fontSize: wp(4),
                fontWeight: '700',
                fontFamily: 'Roboto',
                color: 'black',
              }}>
              Konfirmasi
            </Text>
            <Text
              style={{
                marginHorizontal: wp(4),
                textAlign: 'center',
                fontSize: wp(3.5),
                fontWeight: '400',
                fontFamily: 'Roboto',
                color: 'black',
              }}>
              {message}
            </Text>
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginHorizontal: wp(10),
              marginBottom: wp(5),
            }}>
            <TouchableOpacity onPress={onPressVisible} style={styles.btnNo}>
              <Text
                style={{
                  fontSize: wp(3),
                  fontWeight: '400',
                  color: 'black',
                  fontFamily: 'Roboto',
                }}>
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
                <Text
                  style={{
                    fontSize: wp(3),
                    fontWeight: '400',
                    color: 'white',
                    fontFamily: 'Roboto',
                  }}>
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
    backgroundColor: '#00000066',
  },
});
