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

export default function UbahPindahItem({navigation, route}) {
  const {item} = route.params;
  const [dropdownValue, setDropdownValue] = useState(null);
  const [RawDataLocation, setRawDataLocation] = useState([]);
  const [modalCamera, setModalCamera] = useState(false);
  const [loading, setLoading] = useState(false);
  // console.log(JSON.stringify(RawDataLocation, null, 2));

  const getDataLocationEmpty = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        'https://hdcs.hinodms.co.id/restapitest/frontend/web/index.php/warehouselocationitem/list',
        {
          CompanyCode: `${item.CompanyCode}`,
          WarehouseGroup: `${item.WarehouseGroup}`,
          WarehouseCode: `${item.WarehouseCode}`,
          LocationCode: '',
          MovingCode: '',
          ItemCode: '',
          QtyOnHand: '.00',
          IsAvailable: '1',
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
            ProcFlag: 'GetWarehouseLocationItem',
            'Content-Type': 'application/json',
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

  // console.log('Data Location:', dataLocation);

  const onPressScan = () => {
    setModalCamera(true);
  };
  const onPressSimpan = () => {
    Toast.show({type: 'error', text1: 'Belum ada API nya'});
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
                searchPlaceholder="Pilih Lokasi"
              />
            </View>

            {/* QTY */}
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
                  // backgroundColor: 'red',
                }}>
                <TouchableOpacity>
                  <Icon
                    name="minus-circle-outline"
                    size={wp(5)}
                    color="black"
                  />
                </TouchableOpacity>
                <Text style={[Globalstyle.text12700, styles.textBlack]}>
                  {Number(item.QtyOnHand)}
                </Text>
                <TouchableOpacity>
                  <Icon name="plus-circle-outline" size={wp(5)} color="black" />
                </TouchableOpacity>
              </View>
            </View>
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
                {item.MovingCodeDesc}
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
            <View style={{flexDirection: 'row'}}>
              <Text
                style={[
                  Globalstyle.text12400,
                  styles.textBlack,
                  {width: wp(30)},
                ]}>
                Qty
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
          </View>
        </View>
      </View>

      {/* bottom action location */}
      <BottomActionScan
        data={item}
        onPressScan={onPressScan}
        onPressSimpan={onPressSimpan}
        loading={dataLocation.length === 0}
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
