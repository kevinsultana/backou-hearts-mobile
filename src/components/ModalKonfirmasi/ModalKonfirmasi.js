import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Globalstyle from '../../style/globalstyle';

export default function ModalKonfirmasi({
  visible,
  onPressVisible,
  onPressConfirm,
}) {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onPressVisible}>
      <Pressable style={styles.modalBackdrop} onPress={onPressVisible} />
      <View style={styles.modalContainer}>
        <View
          style={{
            backgroundColor: 'white',
            marginHorizontal: 39,
            borderRadius: 8,
          }}>
          <View
            style={{
              marginTop: 20,
              marginHorizontal: 16,
              marginBottom: 24,
            }}>
            <Text
              style={{
                marginBottom: 24,
                marginHorizontal: 16,
                textAlign: 'center',
                fontSize: 16,
                fontWeight: '700',
                fontFamily: 'Roboto',
                color: 'black',
              }}>
              Konfirmasi
            </Text>
            <Text
              style={{
                marginHorizontal: 16,
                textAlign: 'center',
                fontSize: 14,
                fontWeight: '400',
                fontFamily: 'Roboto',
                color: 'black',
              }}>
              Apabila Anda Yakin Telah Mengambil Seluruh Item Yang Ada Pada
              Dokumen
            </Text>
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginHorizontal: 40,
              marginBottom: 20,
            }}>
            <TouchableOpacity onPress={onPressVisible} style={styles.btnNo}>
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: '400',
                  color: 'black',
                  fontFamily: 'Roboto',
                }}>
                Tidak
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onPressConfirm} style={styles.btnYes}>
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: '400',
                  color: 'white',
                  fontFamily: 'Roboto',
                }}>
                Ya, Konfirm
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  btnYes: {
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: Globalstyle.redColor,
    paddingHorizontal: 16,
  },
  btnNo: {
    borderWidth: 1,
    paddingVertical: 12,
    borderRadius: 8,
    paddingHorizontal: 31,
    borderColor: '#EFEFEF',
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
