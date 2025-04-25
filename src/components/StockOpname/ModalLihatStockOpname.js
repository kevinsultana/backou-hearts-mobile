import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import axios from 'axios';

export default function ModalLihatStockOpname({visible, data, onRequestClose}) {
  const formatTanggal = tanggalString => {
    const bulanID = [
      'Januari',
      'Februari',
      'Maret',
      'April',
      'Mei',
      'Juni',
      'Juli',
      'Agustus',
      'September',
      'Oktober',
      'November',
      'Desember',
    ];

    const dateObj = new Date(tanggalString);
    const tanggal = dateObj.getDate();
    const bulan = bulanID[dateObj.getMonth()];
    const tahun = dateObj.getFullYear();

    return `${tanggal} ${bulan} ${tahun}`;
  };
  return (
    <Modal
      visible={visible}
      onRequestClose={onRequestClose}
      animationType="fade"
      transparent>
      <Pressable onPress={onRequestClose} style={styles.modalOverlay} />
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={[Globalstyle.text16700, styles.textBlack]}>
            Detail Hitung Stock
          </Text>

          <View style={styles.row}>
            <Text
              style={[styles.textBlack, Globalstyle.text12400, styles.label]}>
              Lokasi
            </Text>
            <Text
              style={[
                Globalstyle.text12700,
                styles.textBlack,
                styles.flexShrink,
              ]}>
              {data?.LocationCode}
            </Text>
          </View>

          <View style={styles.row}>
            <Text
              style={[styles.textBlack, Globalstyle.text12400, styles.label]}>
              Item Name
            </Text>
            <Text
              style={[
                Globalstyle.text12700,
                styles.textBlack,
                styles.flexShrink,
              ]}>
              {data?.ItemName}
            </Text>
          </View>

          <View style={styles.row}>
            <Text
              style={[styles.textBlack, Globalstyle.text12400, styles.label]}>
              Item Code
            </Text>
            <Text
              style={[
                Globalstyle.text12700,
                styles.textBlack,
                styles.flexShrink,
              ]}>
              {data?.ItemCode}
            </Text>
          </View>

          <View style={styles.row}>
            <Text
              style={[styles.textBlack, Globalstyle.text12400, styles.label]}>
              Temuan
            </Text>
            <Text
              style={[
                Globalstyle.text12700,
                styles.textBlack,
                styles.flexShrink,
              ]}>
              {data?.FoundQty}
            </Text>
          </View>

          <View style={styles.row}>
            <Text
              style={[styles.textBlack, Globalstyle.text12400, styles.label]}>
              Rusak
            </Text>
            <Text
              style={[
                Globalstyle.text12700,
                styles.textBlack,
                styles.flexShrink,
              ]}>
              {data?.BrokeQty}
            </Text>
          </View>

          <View style={styles.row}>
            <Text
              style={[styles.textBlack, Globalstyle.text12400, styles.label]}>
              Terakhir Diperbarui
            </Text>
            <Text
              style={[
                Globalstyle.text12700,
                styles.textBlack,
                styles.flexShrink,
              ]}>
              {formatTanggal(data?.ChangeDatetimeItem)} -{' '}
              {data?.ChangeUserNameItem}
            </Text>
          </View>

          <TouchableOpacity onPress={onRequestClose} style={styles.btnPrimary}>
            <Text style={[Globalstyle.text14700, styles.textwhite]}>Tutup</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  textRed: {
    color: Globalstyle.redColor,
  },
  textwhite: {
    color: Globalstyle.whiteColor,
  },
  textBlack: {
    color: Globalstyle.blackColor,
  },
  modalOverlay: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    backgroundColor: '#00000085',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    backgroundColor: 'white',
    width: '80%',
    borderRadius: wp(2.5),
    padding: wp(3),
    paddingTop: hp(2),
  },
  row: {
    marginTop: hp(2),
    flexDirection: 'row',
  },
  label: {
    width: wp(25),
  },
  flexShrink: {
    flexShrink: 1,
  },
  qtyControl: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-between',
    maxWidth: wp(25),
    alignItems: 'center',
  },
  inputQty: {
    borderWidth: 1,
    borderColor: '#ccc',
    width: wp(12),
    height: wp(6),
    fontSize: wp(3.5),
    textAlign: 'center',
    paddingVertical: 0,
    paddingHorizontal: 0,
    marginHorizontal: wp(2),
    borderRadius: wp(1),
  },
  btnPrimary: {
    marginTop: hp(3),
    alignItems: 'center',
    backgroundColor: Globalstyle.redColor,
    paddingVertical: hp(1.5),
    borderRadius: wp(2),
  },
  btnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp(2),
    gap: wp(3),
  },
  btnOutline: {
    alignItems: 'center',
    borderColor: Globalstyle.redColor,
    borderWidth: wp(0.25),
    paddingVertical: hp(1.5),
    borderRadius: wp(2),
    flex: 1,
  },
});
