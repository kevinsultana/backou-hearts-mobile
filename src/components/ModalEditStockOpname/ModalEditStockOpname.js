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
import Gap from '../Gap';
import SkeletonLoaderModalSO from '../SkeletonLoader/SkeletonLoaderModalSO';

export default function ModalEditStockOpname({
  visible,
  data,
  onRequestClose,
  onPressSebelumnya,
  onPressSimpanLanjut,
  onPressSimpan,
  dataLength,
  dataIndex,
}) {
  const [EXCWarehouse, setEXCWarehouse] = useState([]);
  const [loading, setLoading] = useState(false);
  const [foundQty, setFoundQty] = useState(0);
  const [brokenQty, setBrokenQty] = useState(0);
  const [showDataEXC, setShowDataEXC] = useState(false);
  const [disableBtnSimpanLanjukan, setDisableBtnSimpanLanjukan] =
    useState(false);
  const [disableBtnSebelumnya, setDisableBtnSebelumnya] = useState(false);

  // console.log(dataLength, dataIndex);
  const newDataLength = dataLength - 1;

  // if (newDataLength == dataIndex) {
  //   setDisableBtnSimpanLanjukan(true);
  //   setDisableBtnSebelumnya(false);
  // } else if (dataIndex == 0) {
  //   setDisableBtnSimpanLanjukan(false);
  //   setDisableBtnSebelumnya(true);
  // } else {
  //   setDisableBtnSimpanLanjukan(false);
  //   setDisableBtnSebelumnya(false);
  // }

  const getDataExcWarehouse = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        'https://hdcs.hinodms.co.id/restapitest/frontend/web/index.php/stockopnameexclmainwhs/list',
        {
          CompanyCode: data?.CompanyCode,
          StockOpnameNo: data?.StockOpnameDocNo,
          ItemCode: data?.ItemCode,
          WhsGroup: '',
          // WhsCode: data?.WhsCode,
          WhsCode: '',
          WhsCodeStockOpname: '',
          UserInfo: [
            {
              LoginID: 'MYHINO001',
              Password: 'password123',
            },
          ],
        },
        {
          headers: {
            Id: 'hmsi',
            Pwd: 'hmsi:hmsipassword123',
            ProcFlag: 'GetStockOpnameExclMainWhs',
            'Content-Type': 'application/json',
          },
        },
      );
      setEXCWarehouse(response.data.GetStockOpnameExclMainWhsResult);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error);
    }
  };

  useEffect(() => {
    getDataExcWarehouse();
    setBrokenQty(Number(data?.BrokeQty));
    setFoundQty(Number(data?.FoundQty));
    setShowDataEXC(false);
  }, [data]);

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
            Hitung Stock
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
            <View style={styles.qtyControl}>
              <TouchableOpacity onPress={() => setFoundQty(foundQty - 1)}>
                <Icon
                  name="minus-circle-outline"
                  size={wp(5)}
                  color={Globalstyle.blackColor}
                />
              </TouchableOpacity>
              <TextInput
                value={foundQty.toString()}
                onChangeText={val => {
                  const formatted = val.replace(/[^0-9.]/g, '');
                  const parts = formatted.split('.');
                  if (parts.length <= 2 && (parts[1]?.length || 0) <= 2) {
                    const cleaned =
                      parts[0].replace(/^0+(?!$)/, '') +
                      (parts[1] ? '.' + parts[1] : '');
                    setFoundQty(cleaned);
                  }
                }}
                keyboardType="decimal-pad"
                style={styles.inputQty}
              />
              <TouchableOpacity onPress={() => setFoundQty(foundQty + 1)}>
                <Icon
                  name="plus-circle-outline"
                  size={wp(5)}
                  color={Globalstyle.blackColor}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.row}>
            <Text
              style={[styles.textBlack, Globalstyle.text12400, styles.label]}>
              Rusak
            </Text>
            <View style={styles.qtyControl}>
              <TouchableOpacity onPress={() => setBrokenQty(brokenQty - 1)}>
                <Icon
                  name="minus-circle-outline"
                  size={wp(5)}
                  color={Globalstyle.blackColor}
                />
              </TouchableOpacity>
              <TextInput
                value={brokenQty.toString()}
                onChangeText={val => {
                  const formatted = val.replace(/[^0-9.]/g, '');
                  const parts = formatted.split('.');
                  if (parts.length <= 2 && (parts[1]?.length || 0) <= 2) {
                    const cleaned =
                      parts[0].replace(/^0+(?!$)/, '') +
                      (parts[1] ? '.' + parts[1] : '');
                    setBrokenQty(cleaned);
                  }
                }}
                keyboardType="decimal-pad"
                style={styles.inputQty}
              />
              <TouchableOpacity onPress={() => setBrokenQty(brokenQty + 1)}>
                <Icon
                  name="plus-circle-outline"
                  size={wp(5)}
                  color={Globalstyle.blackColor}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.row}>
            <Text
              style={[styles.textBlack, Globalstyle.text12400, styles.label]}>
              Item ada di WH lain
            </Text>
            <View
              style={{flexDirection: 'row', alignItems: 'center', gap: wp(2)}}>
              {loading ? (
                <SkeletonLoaderModalSO />
              ) : (
                <Text
                  style={[
                    Globalstyle.text12700,
                    styles.textBlack,
                    styles.flexShrink,
                  ]}>
                  {loading
                    ? 'loading...' // ganti skeleton
                    : EXCWarehouse?.length > 0
                    ? 'Ya'
                    : 'Tidak'}
                </Text>
              )}
              {loading ? null : EXCWarehouse?.length === 0 ? null : (
                <TouchableOpacity onPress={() => setShowDataEXC(!showDataEXC)}>
                  <Icon
                    name={
                      showDataEXC
                        ? 'chevron-up-circle-outline'
                        : 'chevron-down-circle-outline'
                    }
                    size={wp(4)}
                    color={Globalstyle.blackColor}
                  />
                </TouchableOpacity>
              )}
            </View>
          </View>

          {showDataEXC && EXCWarehouse?.length > 0 && (
            <View
              style={{
                borderWidth: wp(0.25),
                borderRadius: wp(2),
                marginTop: wp(2),
                padding: wp(2),
              }}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Text
                  style={[
                    styles.textBlack,
                    Globalstyle.text12400,
                    styles.label,
                  ]}>
                  WHS Code
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: wp(2),
                  }}>
                  <Text
                    style={[
                      Globalstyle.text12700,
                      styles.textBlack,
                      styles.flexShrink,
                    ]}>
                    {EXCWarehouse[0]?.WhsCode}
                  </Text>
                </View>
              </View>
              <Gap height={wp(2)} />
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Text
                  style={[
                    styles.textBlack,
                    Globalstyle.text12400,
                    styles.label,
                  ]}>
                  Location Code
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: wp(2),
                  }}>
                  <Text
                    style={[
                      Globalstyle.text12700,
                      styles.textBlack,
                      styles.flexShrink,
                    ]}>
                    {EXCWarehouse[0]?.LocationCode}
                  </Text>
                </View>
              </View>
              <Gap height={wp(2)} />
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Text
                  style={[
                    styles.textBlack,
                    Globalstyle.text12400,
                    styles.label,
                  ]}>
                  Available Qty
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: wp(2),
                  }}>
                  <Text
                    style={[
                      Globalstyle.text12700,
                      styles.textBlack,
                      styles.flexShrink,
                    ]}>
                    {EXCWarehouse[0]?.AvailableQty}
                  </Text>
                </View>
              </View>
            </View>
          )}

          <TouchableOpacity
            disabled={loading || newDataLength === dataIndex}
            onPress={() =>
              onPressSimpanLanjut(
                data.LocationCode,
                data.ItemCode,
                foundQty.toString(),
                brokenQty.toString(),
              )
            }
            style={
              newDataLength === dataIndex
                ? styles.btnPrimaryDisabled
                : styles.btnPrimary
            }>
            <Text style={[Globalstyle.text14700, styles.textwhite]}>
              Simpan Lanjutkan
            </Text>
          </TouchableOpacity>

          <View style={styles.btnRow}>
            <TouchableOpacity
              disabled={loading || dataIndex === 0}
              onPress={onPressSebelumnya}
              style={
                dataIndex === 0 ? styles.btnOutlineDisabled : styles.btnOutline
              }>
              <Text
                style={[
                  Globalstyle.text14400,
                  dataIndex === 0 ? styles.textGrey : styles.textRed,
                ]}>
                Sebelumnya
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              disabled={loading}
              onPress={() =>
                onPressSimpan(
                  data.LocationCode,
                  data.ItemCode,
                  foundQty.toString(),
                  brokenQty.toString(),
                )
              }
              style={styles.btnOutline}>
              <Text style={[Globalstyle.text14400, styles.textRed]}>
                Simpan
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  textGrey: {
    color: Globalstyle.greyColor,
  },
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
    width: wp(30),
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
    color: Globalstyle.blackColor,
  },
  btnPrimaryDisabled: {
    marginTop: hp(3),
    alignItems: 'center',
    backgroundColor: Globalstyle.lightGreyColor,
    paddingVertical: hp(1.5),
    borderRadius: wp(2),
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
  btnOutlineDisabled: {
    alignItems: 'center',
    borderColor: Globalstyle.lightGreyColor,
    borderWidth: wp(0.25),
    paddingVertical: hp(1.5),
    borderRadius: wp(2),
    flex: 1,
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
