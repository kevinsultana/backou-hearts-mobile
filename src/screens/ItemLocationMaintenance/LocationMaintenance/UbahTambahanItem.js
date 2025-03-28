import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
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

export default function UbahTambahanItem({navigation, route}) {
  const {item} = route.params;
  // console.log('ada item ad qty', JSON.stringify(item, null, 2));
  const [dropdownValue, setDropdownValue] = useState(null);
  const [RawDataItem, setRawDataItem] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalCamera, setModalCamera] = useState(false);
  // console.log(JSON.stringify(RawDataItem, null, 2));

  const year = new Date().getFullYear();
  const month = new Date().getMonth() + 1;
  const periodMonth = month.toString().padStart(2, '0');

  const getDataLocationEmpty = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        'https://hdcs.hinodms.co.id/restapi/frontend/web/index.php/masterstocklistitem/list',
        {
          CompanyCode: `${item.CompanyCode}`,
          PeriodMonth: `${periodMonth}`,
          PeriodYear: `${year}`,
          WarehouseGroup: `${item.WarehouseGroup}`,
          WarehouseCode: `${item.WarehouseCode}`,
          ItemCode: '',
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

  const dataItemCode = RawDataItem?.map(item => ({
    name: `${item.ItemName} - ${item.ItemNo}`,
    value: item.ItemNo,
  }));

  // console.log(JSON.stringify(RawDataItem, null, 2));

  const dataItem = [
    {name: 'A', value: 'A'},
    {name: 'B', value: 'B'},
    {name: 'C', value: 'C'},
    {name: 'D', value: 'D'},
  ];

  const onPressScan = () => {
    console.log('scan');
    setModalCamera(true);
  };
  const onPressSimpan = () => {
    console.log('simpan');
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
                selectedTextStyle={[Globalstyle.text12400, styles.textBlack]}
                itemTextStyle={[Globalstyle.text12400, styles.textBlack]}
                search={true}
                searchPlaceholder="Pilih Item"
                inputSearchStyle={[Globalstyle.text12400, styles.textBlack]}
              />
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
              <Text
                style={[
                  Globalstyle.text12700,
                  styles.textBlack,
                  {width: wp(55)},
                ]}>
                {item.LocationCode}
              </Text>
            </View>

            {/* QTY */}
            <View style={{flexDirection: 'row', marginBottom: hp(2)}}>
              <Text
                style={[
                  Globalstyle.text12400,
                  styles.textBlack,
                  {width: wp(30)},
                ]}>
                Qty
              </Text>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: wp(26),
                  // backgroundColor: 'red',
                }}>
                <TouchableOpacity>
                  <Icon
                    name="minus-circle-outline"
                    size={wp(5)}
                    color="black"
                  />
                </TouchableOpacity>
                <Text style={[Globalstyle.text12700, styles.textBlack]}>0</Text>
                <TouchableOpacity>
                  <Icon name="plus-circle-outline" size={wp(5)} color="black" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* bottom action location */}
      <BottomActionScan
        data={item}
        onPressScan={onPressScan}
        onPressSimpan={onPressSimpan}
        loading={loading}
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
