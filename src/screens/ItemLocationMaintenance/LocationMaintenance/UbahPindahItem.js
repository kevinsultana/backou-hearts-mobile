import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import Globalstyle from '../../../style/globalstyle';
import HeaderBar from '../../../components/HeaderBar/HeaderBar';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {Dropdown} from 'react-native-element-dropdown';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import BottomActionScan from '../../../components/ItemLocation/LocationMaintenance/BottomActionScan';
import axios from 'axios';
import ModalCameraItemLocation from '../../../components/ItemLocation/ModalCameraItemLocation';
import Toast from 'react-native-toast-message';
import {GlobalContext} from '../../../context/GlobalContext';
import BaseApi from '../../../API/BaseApi';
import EncryptedStorage from 'react-native-encrypted-storage';

export default function UbahPindahItem({navigation, route}) {
  const {item} = route.params;
  const [dropdownValue, setDropdownValue] = useState(null);
  const [RawDataLocation, setRawDataLocation] = useState([]);
  const [modalCamera, setModalCamera] = useState(false);
  const [loading, setLoading] = useState(false);
  const [qtyToTransfer, setQtyToTransfer] = useState(0);

  const {userProfile} = useContext(GlobalContext);
  // console.log(JSON.stringify(item, null, 2));

  const getDataLocationEmpty = async () => {
    setLoading(true);
    setRawDataLocation([]);
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      const response = await BaseApi.post(
        '/warehouse-location-item',
        {
          CompanyCode: `${item.CompanyCode}`,
          WarehouseGroup: `${item.WarehouseGroup}`,
          WarehouseCode: `${item.WarehouseCode}`,
          LocationCode: '',
          MovingCode: '',
          ItemCode: '',
          QtyOnHand: '',
          IsAvailable: '',
          // IsStockOpname:'0',
          // ExcWarehouseCode: `${item.WarehouseCode}`,
          UserInfo: [
            {
              LoginID: 'MYHINO001',
              Password: 'password123',
            },
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${userToken.accessToken}`,
          },
        },
      );
      const data = response.data.GetWarehouseLocationItemResult;
      setRawDataLocation(data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error.message);
    }
  };

  useEffect(() => {
    getDataLocationEmpty();
  }, []);

  const dataLocation = RawDataLocation?.map(item => ({
    name: item.LocationCode,
    value: item.LocationCode,
  }));

  // console.log(
  //   'Data Location:',
  //   dataLocation.find(item => item.value === 'A01-AA2'),
  // );

  const onPressScan = () => {
    setModalCamera(true);
  };

  const handleIncrease = () => {
    const currentQty = parseFloat(qtyToTransfer);
    const maxQty = parseFloat(item.QtyAvailable);

    if (currentQty + 1 <= maxQty) {
      setQtyToTransfer(currentQty + 1);
    }
  };

  const handleDecrease = () => {
    if (qtyToTransfer > 0) {
      setQtyToTransfer(Number(qtyToTransfer) - 1);
    }
  };

  // console.log(JSON.stringify(item, null, 2));
  // console.log(JSON.stringify(userProfile, null, 2));
  // console.log(dropdownValue);

  const formatDate = new Date(Date.now() + 7 * 60 * 60 * 1000)
    .toISOString()
    .replace('T', ' ')
    .split('.')[0];

  const apiData = {
    CompanyCode: `${item.CompanyCode}`,
    ItemCode: `${item.ItemCode}`,
    WhGroup: `${item.WarehouseGroup}`,
    WhCode: `${item.WarehouseCode}`,
    FromLocationCode: `${item.LocationCode}`,
    ToLocationCode: `${dropdownValue}`,
    CreationUserId: `${userProfile[0].EmployeeNo}`,
    ModifiedUserId: `${userProfile[0].EmployeeNo}`,
    Flag: `${qtyToTransfer === 0 ? '0' : '1'}`,
    TransferDate: `${qtyToTransfer === 0 ? '' : formatDate}`,
    Qty: `${qtyToTransfer === 0 ? '' : Number(qtyToTransfer).toFixed(2)}`,
    Purpose: `${qtyToTransfer === 0 ? '' : 'Maintance Lokasi Via Mobile Apps'}`,
    ApprovalUserId: `${qtyToTransfer === 0 ? '' : userProfile[0].EmployeeNo}`,
    UserInfo: [
      {
        LoginID: 'MYHINO001',
        Password: 'password123',
      },
    ],
  };

  // console.log(JSON.stringify(apiData, null, 2));

  const updateDataItemToPrint = {
    CompanyCode: item?.CompanyCode,
    WarehouseCode: item?.WarehouseCode,
    WarehouseName: item?.WarehouseName,
    ItemCode: item?.ItemCode,
    ItemName: item?.ItemName,
    MovingCode: item?.MovingCode,
    LocationCode: apiData?.ToLocationCode,
  };

  const handleSubmit = async () => {
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);

      const response = await BaseApi.post('/item-warehouse-location', apiData, {
        headers: {
          Authorization: `Bearer ${userToken.accessToken}`,
        },
      });
      const data = response.data.GetItemWarehouseLocationResult;
      // console.log(JSON.stringify(data, null, 2));

      if (data.StatusCode === '422') {
        Toast.show({
          type: 'error',
          text1: 'Pindah Item Gagal',
          text2: `${data.Message}`,
        });
        return;
      }

      const pindahHistory = await BaseApi.post(
        '/item-location-histories',
        {
          whs_code: `${item.WarehouseCode}`,
          whs_name: `${item.WarehouseName}`,
          location_code: `${item.LocationCode}`,
          item_code: `${item.ItemCode}`,
          item_name: `${item.ItemName}`,
          quantity: `${apiData?.Qty}`,
          moving_code: `${item.MovingCode}`,
          moving_code_description: `${item.MovingCodeDesc}`,
          final_grading: `${item.FinalGrading}`,
          segmentation_class: `${item.SegmentationClass}`,
          Action: 'pindah lokasi',
        },
        {
          headers: {
            Authorization: `Bearer ${userToken.accessToken}`,
          },
        },
      );
      // console.log(
      //   'history pindah',
      //   JSON.stringify(pindahHistory.data, null, 2),
      // );

      Toast.show({
        type: 'success',
        text1: 'Pindah Item Berhasil',
        text2: `Berhasil Memindahkan ${item.ItemCode} ke ${apiData.ToLocationCode} `,
      });
      navigation.replace('PreviewPrinter', {
        selectedOption: 'Semua Label',
        selectedData: [updateDataItemToPrint],
      });
    } catch (error) {
      console.log(error);
    }
  };

  const onPressSimpan = () => {
    if (dropdownValue === null) {
      Toast.show({type: 'error', text1: 'Isi Kode Lokasi Tujuan'});
    } else {
      handleSubmit();
    }
  };

  const scannedData = data => {
    const isValidLocation = dataLocation.some(item => item.value === data);

    if (isValidLocation) {
      Toast.show({type: 'success', text1: `Lokasi ditemukan ${data}`});
      setDropdownValue(data);
    } else {
      Toast.show({type: 'error', text1: `Lokasi tidak ditemukan ${data}`});
    }
  };

  const isQtyAvailable = () => {
    const qtyAvail = parseFloat(item.QtyAvailable);
    if (qtyAvail > 0) {
      return true;
    } else {
      return false;
    }
  };
  const isTrue = isQtyAvailable();

  return (
    <SafeAreaView style={Globalstyle.safeAreaViewBackground}>
      <HeaderBar
        title="Item Location Maintenance"
        onPress={() => navigation.goBack()}
      />

      <View style={{flex: 1}}>
        <View
          style={{
            marginTop: hp(2.5),
            marginHorizontal: wp(4),
            borderWidth: wp(0.25),
            borderRadius: wp(3),
            borderColor: Globalstyle.borderColor,
          }}>
          <View
            style={{
              borderBottomWidth: wp(0.25),
              padding: wp(3),
              backgroundColor: Globalstyle.lightWhiteColor,
              borderTopLeftRadius: wp(3),
              borderTopRightRadius: wp(3),
              borderColor: Globalstyle.borderColor,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text style={[Globalstyle.text14700, styles.textBlack]}>
              Konfirmasi Perpindahan Item
            </Text>
          </View>

          {/* data detail item */}
          <View style={{marginVertical: hp(2), marginHorizontal: wp(3)}}>
            {/* kode gudang */}
            <View style={{flexDirection: 'row', marginBottom: hp(2)}}>
              <Text
                style={[
                  Globalstyle.text12400,
                  styles.textBlack,
                  {width: wp(30)},
                ]}>
                Kode Gudang
              </Text>
              <Text
                style={[
                  Globalstyle.text12700,
                  styles.textBlack,
                  {width: wp(55)},
                ]}>
                {item.WarehouseCode}
              </Text>
            </View>

            {/* nama gudang */}
            <View style={{flexDirection: 'row'}}>
              <Text
                style={[
                  Globalstyle.text12400,
                  styles.textBlack,
                  {width: wp(30)},
                ]}>
                Nama Gudang
              </Text>
              <Text
                style={[
                  Globalstyle.text12700,
                  styles.textBlack,
                  {width: wp(55)},
                ]}>
                {item.WarehouseName}
              </Text>
            </View>
          </View>
        </View>

        {/* Lokasi Tujuan */}
        <View
          style={{
            marginTop: hp(2.5),
            marginHorizontal: wp(4),
            borderWidth: wp(0.25),
            borderRadius: wp(3),
            borderColor: Globalstyle.borderColor,
          }}>
          <View
            style={{
              borderBottomWidth: wp(0.25),
              padding: wp(3),
              backgroundColor: Globalstyle.lightWhiteColor,
              borderTopLeftRadius: wp(3),
              borderTopRightRadius: wp(3),
              borderColor: Globalstyle.borderColor,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text style={[Globalstyle.text14700, styles.textBlack]}>
              Lokasi Tujuan
            </Text>
          </View>

          {/* data detail item */}
          <View style={{marginVertical: hp(2), marginHorizontal: wp(3)}}>
            {/* kode Lokasi */}
            <View style={{flexDirection: 'row', marginBottom: hp(2)}}>
              <Text
                style={[
                  Globalstyle.text12400,
                  styles.textBlack,
                  {width: wp(30)},
                ]}>
                Kode Lokasi
              </Text>
              <Dropdown
                style={{width: wp(40)}}
                data={dataLocation}
                labelField="name"
                valueField="value"
                value={dropdownValue}
                onChange={selectedItem => {
                  setDropdownValue(selectedItem.value);
                }}
                placeholder={loading ? 'Loading...' : 'Pilih Lokasi'}
                placeholderStyle={[Globalstyle.text12400, styles.textBlack]}
                selectedTextStyle={[Globalstyle.text12700, styles.textBlack]}
                itemTextStyle={[Globalstyle.text12400, styles.textBlack]}
                search={true}
                searchPlaceholder="Cari Lokasi"
                inputSearchStyle={[Globalstyle.text12400, styles.textBlack]}
              />
            </View>

            {/* QTY */}
            {isTrue && (
              <View style={{flexDirection: 'row', marginBottom: hp(2)}}>
                <Text
                  style={[
                    Globalstyle.text12400,
                    styles.textBlack,
                    {width: wp(30)},
                  ]}>
                  Qty Dipindahkan
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: wp(26),
                  }}>
                  <TouchableOpacity onPress={handleDecrease}>
                    <Icon
                      name="minus-circle-outline"
                      size={wp(5)}
                      color="black"
                    />
                  </TouchableOpacity>
                  <TextInput
                    style={{
                      borderWidth: wp(0.25),
                      borderColor: Globalstyle.borderColor,
                      borderRadius: 5,
                      paddingHorizontal: 10,
                      paddingVertical: 1,
                      // width: wp(30),
                      height: hp(3),
                      color: '#000',
                      fontSize: wp(3.5),
                    }}
                    value={qtyToTransfer.toString()}
                    onChangeText={text => {
                      const cleaned = text.replace(',', '.');
                      const regex = /^\d*\.?\d{0,2}$/;

                      1;
                      if (regex.test(cleaned) || cleaned === '') {
                        setQtyToTransfer(cleaned); // Tetap simpan sebagai string
                      }
                      setTimeout(() => {
                        if (cleaned > Number(item.QtyAvailable)) {
                          setQtyToTransfer(Number(item.QtyAvailable));
                        }
                      }, 1000);
                    }}
                    keyboardType="decimal-pad"
                  />
                  <TouchableOpacity onPress={handleIncrease}>
                    <Icon
                      name="plus-circle-outline"
                      size={wp(5)}
                      color="black"
                    />
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        </View>

        {/* Lokasi saat ini */}
        <View
          style={{
            marginTop: hp(2.5),
            marginHorizontal: wp(4),
            borderWidth: wp(0.25),
            borderRadius: wp(3),
            borderColor: Globalstyle.borderColor,
          }}>
          <View
            style={{
              borderBottomWidth: wp(0.25),
              padding: wp(3),
              backgroundColor: Globalstyle.lightWhiteColor,
              borderTopLeftRadius: wp(3),
              borderTopRightRadius: wp(3),
              borderColor: Globalstyle.borderColor,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text style={[Globalstyle.text14700, styles.textBlack]}>
              Lokasi Saat Ini
            </Text>
          </View>

          {/* data detail item */}
          <View style={{marginVertical: hp(2), marginHorizontal: wp(3)}}>
            {/* kode Lokasi */}
            <View style={{flexDirection: 'row', marginBottom: hp(2)}}>
              <Text
                style={[
                  Globalstyle.text12400,
                  styles.textBlack,
                  {width: wp(30)},
                ]}>
                Kode Lokasi
              </Text>
              <Text
                style={[
                  Globalstyle.text12700,
                  styles.textBlack,
                  {width: wp(55)},
                ]}>
                {item.LocationCode}
              </Text>
            </View>

            {/* nama gudang */}
            <View style={{flexDirection: 'row', marginBottom: hp(2)}}>
              <Text
                style={[
                  Globalstyle.text12400,
                  styles.textBlack,
                  {width: wp(30)},
                ]}>
                Item
              </Text>
              <Text
                style={[
                  Globalstyle.text12700,
                  styles.textBlack,
                  {width: wp(55)},
                ]}>
                {item.ItemCode} - {item.ItemName}
              </Text>
            </View>

            {/* Moving Code */}
            <View style={{flexDirection: 'row', marginBottom: hp(2)}}>
              <Text
                style={[
                  Globalstyle.text12400,
                  styles.textBlack,
                  {width: wp(30)},
                ]}>
                Moving Code
              </Text>
              <Text
                style={[
                  Globalstyle.text12700,
                  styles.textBlack,
                  {width: wp(55)},
                ]}>
                MC {item.MovingCode}
              </Text>
            </View>

            {/* item grading */}
            <View style={{flexDirection: 'row', marginBottom: hp(2)}}>
              <Text
                style={[
                  Globalstyle.text12400,
                  styles.textBlack,
                  {width: wp(30)},
                ]}>
                Item Grading
              </Text>
              <Text
                style={[
                  Globalstyle.text12700,
                  styles.textBlack,
                  {width: wp(55)},
                ]}>
                {item.FinalGrading} - {item.StockStrategyDesc}
              </Text>
            </View>

            {/* qty */}
            <View style={{flexDirection: 'row', marginBottom: hp(2)}}>
              <Text
                style={[
                  Globalstyle.text12400,
                  styles.textBlack,
                  {width: wp(30)},
                ]}>
                Qty On Hand
              </Text>
              <Text
                style={[
                  Globalstyle.text12700,
                  styles.textBlack,
                  {width: wp(55)},
                ]}>
                {Number(item.QtyOnHand)}
              </Text>
            </View>

            <View style={{flexDirection: 'row'}}>
              <Text
                style={[
                  Globalstyle.text12400,
                  styles.textBlack,
                  {width: wp(30)},
                ]}>
                Qty Available
              </Text>
              <Text
                style={[
                  Globalstyle.text12700,
                  styles.textBlack,
                  {width: wp(55)},
                ]}>
                {Number(item.QtyAvailable)}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* bottom action location */}
      <BottomActionScan
        data={item}
        onPressScan={onPressScan}
        onPressSimpan={
          () => onPressSimpan()
          // navigation.navigate('PreviewPrinter', {
          //   selectedOption: 'Semua Label',
          //   selectedData: [updateDataItemToPrint],
          // })
        }
        loading={dataLocation.length === 0}
        disabled={dropdownValue === null}
      />

      <ModalCameraItemLocation
        visible={modalCamera}
        onPressVisible={() => setModalCamera(false)}
        scannedData={scannedData}
        data={item}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  textBlack: {color: Globalstyle.blackColor},
});
