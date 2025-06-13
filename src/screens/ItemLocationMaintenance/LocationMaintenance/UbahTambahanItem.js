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
import EncryptedStorage from 'react-native-encrypted-storage';
import BaseApi from '../../../API/BaseApi';

export default function UbahTambahanItem({navigation, route}) {
  const {item} = route.params;
  // console.log('ada item ad qty', JSON.stringify(item, null, 2));
  const [dropdownValue, setDropdownValue] = useState(null);
  const [RawDataItem, setRawDataItem] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalCamera, setModalCamera] = useState(false);
  const [qtyToTransfer, setQtyToTransfer] = useState(0);
  // console.log(JSON.stringify(dropdownValue, null, 2));

  const year = new Date().getFullYear();
  const month = new Date().getMonth() + 1;
  const periodMonth = month.toString().padStart(2, '0');
  // console.log(periodMonth);

  const dataItem = RawDataItem?.find(item => item.ItemNo === dropdownValue);

  const updateDataItemToPrint = {
    ...item,
    ItemCode: dataItem?.ItemNo,
    ItemName: dataItem?.ItemName,
    MovingCode: dataItem?.MovingCode,
    MovingCodeDesc: dataItem?.MovingCodeDescription,
  };
  // console.log(JSON.stringify(updateDataItemToPrint, null, 2));

  const getDataLocationEmpty = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        'https://hdcs.hinodms.co.id/restapitest/frontend/web/index.php/masterstocklistitem/list',
        {
          CompanyCode: `${item.CompanyCode}`,
          PeriodMonth: `${periodMonth}`,
          PeriodYear: `${year}`,
          WhsGroup: ``,
          WhsCode: `${item.WarehouseCode}`,
          ItemCode: '',
          IsStockOpname: '0',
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
            ProcFlag: 'GetMasterStockListItem',
            'Content-Type': 'application/json',
          },
        },
      );
      const data = response.data.GetMasterStockListItemResult;
      setRawDataItem(data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log(error.message);
    }
  };

  useEffect(() => {
    getDataLocationEmpty();
  }, []);

  useEffect(() => {
    setQtyToTransfer(0);
  }, [dropdownValue]);

  // console.log(JSON.stringify(RawDataItem, null, 2));

  const dataItemCode = RawDataItem?.map(item => ({
    name: `${item.ItemName} - ${item.ItemNo}`,
    value: item.ItemNo,
  }));

  const onPressScan = () => {
    setModalCamera(true);
  };
  const onPressSimpan = () => {
    if (dropdownValue === null) {
      Toast.show({type: 'error', text1: 'Isi Kode Item'});
      return;
    }
    handleSubmitAddItem();
  };

  const scannedData = data => {
    const isValidLocation = dataItemCode.some(item => item.value === data);

    if (isValidLocation) {
      Toast.show({type: 'success', text1: 'Item ditemukan'});
      setDropdownValue(data);
    } else {
      Toast.show({type: 'error', text1: 'Item tidak ditemukan'});
    }
  };

  // console.log('dataItem', JSON.stringify(dataItem, null, 2));
  const formatDate = new Date(Date.now() + 7 * 60 * 60 * 1000)
    .toISOString()
    .replace('T', ' ')
    .split('.')[0];

  const {userProfile} = useContext(GlobalContext);

  const dataDetailAPI = RawDataItem?.find(
    item => item.ItemNo === dropdownValue,
  );

  const dataApi = {
    CompanyCode: `${item.CompanyCode}`,
    ItemCode: `${dropdownValue}`,
    WhGroup: `${item.WarehouseGroup}`,
    WhCode: `${item.WarehouseCode}`,
    FromLocationCode: `${dataDetailAPI?.MainLocation || ''}`,
    ToLocationCode: `${item.LocationCode}`,
    CreationUserId: `${userProfile[0].EmployeeNo}`,
    ModifiedUserId: `${userProfile[0].EmployeeNo}`,
    Flag: `${qtyToTransfer > 0 ? '1' : '0'}`,
    TransferDate: `${qtyToTransfer > 0 ? `${formatDate}` : ''}`,
    Qty: `${qtyToTransfer > 0 ? `${qtyToTransfer}` : ''}`,
    Purpose: `${qtyToTransfer > 0 ? `Transfer Qty` : ''}`,
    ApprovalUserId: `${userProfile[0].EmployeeNo}`,
    UserInfo: [
      {
        LoginID: 'MYHINO001',
        Password: 'password123',
      },
    ],
  };
  // console.log('body payload', JSON.stringify(dataApi, null, 2));

  const dataAPIPindahHistory = {
    whs_code: `${item.WarehouseCode}`,
    whs_name: `${item.WarehouseName}`,
    location_code: `${item.LocationCode}`,
    item_code: `${dataApi?.ItemCode}`,
    item_name: `${dataDetailAPI?.ItemName}`,
    quantity: `${qtyToTransfer}`,
    moving_code: `${dataDetailAPI?.MovingCode}`,
    moving_code_description: `${dataDetailAPI?.MovingCodeDescription}`,
    final_grading: `${dataDetailAPI?.FinalGrading}`,
    segmentation_class: `${dataDetailAPI?.SegmentationClass}`,
    Action: 'tambah item',
  };

  // console.log(JSON.stringify(dataaa, null, 2));

  const handleSubmitAddItem = async () => {
    try {
      // const response = await axios.post(
      //   'https://apitest.hinodms.co.id/Request.ashx',
      //   dataApi,
      //   {
      //     headers: {
      //       Id: 'hmsi',
      //       Pwd: 'hmsi:hmsipassword123',
      //       ProcFlag: 'ItemWarehouseLocation',
      //       'Content-Type': 'application/json',
      //     },
      //   },
      // );
      // console.log(
      //   'respon api hino',
      //   JSON.stringify(response.data.GetItemWarehouseLocationResult, null, 2),
      // );
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);

      const response = await BaseApi.post('/item-warehouse-location', dataApi, {
        headers: {
          Authorization: `Bearer ${userToken.accessToken}`,
        },
      });

      const status = response.data.GetItemWarehouseLocationResult.StatusCode;
      const message = response.data.GetItemWarehouseLocationResult.Message;
      if (status == '422') {
        Toast.show({
          type: 'error',
          text1: 'Penambahan Item Gagal',
          text2: `${message}`,
        });
        return;
      }

      const tambahItemHistory = await BaseApi.post(
        '/item-location-histories',
        dataAPIPindahHistory,
        {
          headers: {
            Authorization: `Bearer ${userToken.accessToken}`,
          },
        },
      );
      Toast.show({
        type: 'success',
        text1: 'Penambahan Item Berhasil',
        text2: `Berhasil menambahkan ${dataApi.ItemCode} ke lokasi ${dataApi.ToLocationCode}`,
      });
      navigation.replace('PreviewPrinter', {
        selectedOption: 'Semua Label',
        selectedData: [updateDataItemToPrint],
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleIncrease = () => {
    const currentQty = parseFloat(qtyToTransfer);
    const maxQty = parseFloat(dataItem?.Available);

    if (currentQty + 1 <= maxQty) {
      setQtyToTransfer(currentQty + 1);
    }
  };

  const handleDecrease = () => {
    if (qtyToTransfer > 0) {
      setQtyToTransfer(Number(qtyToTransfer) - 1);
    }
  };

  // console.log(JSON.stringify(dataItem, null, 2));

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
              Konfirmasi Penambahan Item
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
            <View style={{flexDirection: 'row', marginBottom: hp(2)}}>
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

            {/* item */}
            <View style={{flexDirection: 'row'}}>
              <Text
                style={[
                  Globalstyle.text12400,
                  styles.textBlack,
                  {width: wp(30)},
                ]}>
                Item
              </Text>
              <Dropdown
                style={{width: wp(55)}}
                data={dataItemCode}
                labelField="name"
                valueField="value"
                value={dropdownValue}
                onChange={selectedItem => {
                  setDropdownValue(selectedItem.value);
                }}
                placeholder={loading ? 'Loading . . . ' : 'Pilih Item'}
                placeholderStyle={[Globalstyle.text12400, styles.textBlack]}
                selectedTextStyle={[Globalstyle.text12700, styles.textBlack]}
                itemTextStyle={[Globalstyle.text12400, styles.textBlack]}
                search={true}
                searchPlaceholder="Cari Item"
                inputSearchStyle={[Globalstyle.text12400, styles.textBlack]}
              />
            </View>

            {dataItem?.MainLocation && (
              <>
                {/* qty */}
                <View style={{flexDirection: 'row', marginVertical: hp(2)}}>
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
                    {dataItem?.OnHand === '.00' ? '0.00' : dataItem?.OnHand}
                  </Text>
                </View>

                {/* qty yang di ubah */}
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
                          if (cleaned > Number(dataItem?.OnHand)) {
                            setQtyToTransfer(Number(dataItem?.OnHand));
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
              </>
            )}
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
            <View style={{flexDirection: 'row'}}>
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

            {dataItem?.MainLocation && (
              <View style={{flexDirection: 'row', marginVertical: hp(2)}}>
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
                  {dataItem?.Available === '.00' ? '0.00' : dataItem?.Available}
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>

      {/* bottom action location */}
      <BottomActionScan
        data={item}
        onPressScan={onPressScan}
        onPressSimpan={onPressSimpan}
        loading={dataItemCode.length === 0}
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
