import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import Globalstyle from '../../../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import HeaderBar from '../../../components/HeaderBar/HeaderBar';
import DataDetailItem from '../../../components/ItemLocation/LocationMaintenance/DataDetailItem';
import BottomActionLocation from '../../../components/ItemLocation/LocationMaintenance/BottomActionLocation';
import Icon from 'react-native-vector-icons/FontAwesome5';
import ModalKonfirmasi from '../../../components/ItemLocation/LocationMaintenance/ModalKonfirmasi';
import ModalPilihLabel from '../../../components/ItemLocation/LocationMaintenance/ModalPilihLabel';
import Toast from 'react-native-toast-message';
import axios from 'axios';
import {GlobalContext} from '../../../context/GlobalContext';
import BaseApi from '../../../API/BaseApi';
import EncryptedStorage from 'react-native-encrypted-storage';
import OtherDataDetail from '../../../components/OtherDataDetail/OtherDataDetail';

export default function LihatDetailItem({navigation, route}) {
  const {item} = route.params;

  const [showModalKonfirmasi, setShowModalKonfirmasi] = useState(false);
  const [showModalPilihLabel, setShowModalPilihLabel] = useState(false);
  const [initialData, setInitialData] = useState(item);

  const [dataExcWh, setDataExcWh] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleCetakLabel = () => {
    if (initialData.ItemCode === '') {
      navigation.navigate('PreviewPrinter', {
        selectedOption: 'Label Lokasi',
        selectedData: [initialData],
      });
    } else {
      setShowModalPilihLabel(true);
    }
  };

  const pushToPrint = selectedOption => {
    setShowModalPilihLabel(false);

    navigation.navigate('PreviewPrinter', {
      selectedOption: selectedOption,
      selectedData: [initialData],
    });
  };

  const handleBottomAction = () => {
    if (initialData.QtyOnHand === '.00') {
      // console.log('kosong qty');
      navigation.navigate('UbahTambahanItem', {item: initialData});
    } else if (initialData.ItemCode === '') {
      // console.log('kosong item');
      navigation.navigate('UbahTambahanItem', {item: initialData});
    } else if (initialData.ItemCode !== '' && item.QtyOnHand !== '.00') {
      // console.log('Pindahkan item di lokasi ini');
      navigation.navigate('UbahPindahItem', {item: initialData});
    }
  };

  // console.log(JSON.stringify(item, null, 2));
  const {userProfile} = useContext(GlobalContext);
  const dataApi = {
    CompanyCode: `${initialData.CompanyCode}`,
    ItemCode: `${initialData.ItemCode}`,
    WhGroup: `${initialData.WarehouseGroup}`,
    WhCode: `${initialData.WarehouseCode}`,
    FromLocationCode: `${initialData.LocationCode}`,
    ToLocationCode: '',
    CreationUserId: '',
    ModifiedUserId: `${userProfile[0].EmployeeNo}`,
    Flag: '0',
    TransferDate: '',
    Qty: '',
    Purpose: '',
    ApprovalUserId: '',
    UserInfo: [
      {
        LoginID: 'MYHINO001',
        Password: 'password123',
      },
    ],
  };
  // console.log(JSON.stringify(item, null, 2));

  const submitAPIExcWh = async () => {
    setLoading(true);
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      const response = await BaseApi.post(
        '/warehouse-location-item',
        {
          CompanyCode: `${initialData.CompanyCode}`,
          WarehouseGroup: '',
          WarehouseCode: '',
          LocationCode: `${initialData.LocationCode}`,
          MovingCode: '',
          ItemCode: '',
          QtyOnHand: '',
          IsAvailable: '',
          IsStockOpname: '0',
          ExcWarehouseCode: `${initialData.WarehouseCode}`,
          UserInfo: [{}],
        },
        {
          headers: {
            Authorization: `Bearer ${userToken.accessToken}`,
          },
        },
      );

      const result = response.data.GetWarehouseLocationItemResult;
      // console.log(JSON.stringify(result, null, 2));
      setDataExcWh(result);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error(error);
    }
  };

  useEffect(() => {
    submitAPIExcWh();
  }, [initialData]);

  const updateDataLihat = async item => {
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      const response = await BaseApi.post(
        '/warehouse-location-item',
        {
          CompanyCode: item.CompanyCode,
          WarehouseGroup: '',
          WarehouseCode: item.WarehouseCode,
          LocationCode: item.LocationCode,
          MovingCode: '',
          ItemCode: '',
          QtyOnHand: '',
          IsAvailable: '',
          IsStockOpname: '0',
          ExcWarehouseCode: '',
          UserInfo: [{}],
        },
        {
          headers: {
            Authorization: `Bearer ${userToken.accessToken}`,
          },
        },
      );

      const result = response.data.GetWarehouseLocationItemResult[0];
      setInitialData(result);
    } catch (error) {
      console.log(error);
    }
  };

  const submitDeleteItem = async () => {
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      const response = await BaseApi.post('/item-warehouse-location', dataApi, {
        headers: {
          Authorization: `Bearer ${userToken.accessToken}`,
        },
      });
      const message = response.data.GetItemWarehouseLocationResult.Message;

      Toast.show({
        type: 'success',
        text1: `Item Berhasil dihapus`,
        text2: `Berhasil menghapus ${dataApi.ItemCode} dari lokasi ${dataApi.FromLocationCode}`,
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteHistory = async () => {
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);

      const updateHistories = await BaseApi.post(
        '/item-location-histories',
        {
          whs_code: `${item.WarehouseCode}`,
          whs_name: `${item.WarehouseName}`,
          location_code: `${item.LocationCode}`,
          item_code: `${item.ItemCode}`,
          item_name: `${item.ItemName}`,
          quantity: '',
          moving_code: `${item.MovingCode}`,
          moving_code_description: `${item.MovingCodeDesc}`,
          final_grading: `${item.FinalGrading}`,
          segmentation_class: `${item.SegmentationClass}`,
          Action: 'hapus item',
        },
        {
          headers: {
            Authorization: `Bearer ${userToken.accessToken}`,
          },
        },
      );

      // console.log(JSON.stringify(updateHistories, null, 2));
    } catch (error) {
      console.log('error api history', error);
    }
  };

  const hadleDeleteItem = () => {
    setShowModalKonfirmasi(false);
    submitDeleteItem();
    handleDeleteHistory();
    navigation.goBack();
  };

  const {userPrivilege} = useContext(GlobalContext);

  const privilegeItemLocation = (userPrivilege?.menus || []).find(
    menu => menu.menu_name === 'Item Location',
  );

  return (
    <SafeAreaView style={Globalstyle.safeAreaViewBackground}>
      <HeaderBar
        onPress={() => navigation.goBack()}
        title="Item Location Maintenance"
      />

      {/* detail item container */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{flex: 1.5}}>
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
                Details Lokasi
              </Text>
              {initialData.QtyAvailable === '.00' &&
                initialData.ItemName !== '' &&
                initialData.QtyOnHand === '.00' &&
                !privilegeItemLocation?.allow_update === false && (
                  <TouchableOpacity
                    onPress={() => setShowModalKonfirmasi(true)}
                    style={{marginRight: wp(2)}}>
                    <Icon
                      name="trash-alt"
                      size={wp(5)}
                      color={Globalstyle.redColor}
                    />
                  </TouchableOpacity>
                )}
            </View>

            {/* data detail item */}
            <View style={{marginVertical: hp(2), marginHorizontal: wp(3)}}>
              <DataDetailItem data={initialData} />
            </View>
          </View>
        </View>

        {loading || dataExcWh.length === 0 ? null : (
          <View style={{flex: 1, marginTop: hp(2)}}>
            <View
              style={{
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
                  Lihat Juga Di
                </Text>
              </View>

              {/* data detail item */}
              <View style={{marginVertical: hp(2), marginHorizontal: wp(3)}}>
                {dataExcWh.map((item, index) => (
                  <OtherDataDetail
                    key={index}
                    item={item}
                    onPressLihat={data => updateDataLihat(data)}
                  />
                ))}
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Modal Konfirmasi */}
      <ModalKonfirmasi
        visible={showModalKonfirmasi}
        onRequestClose={() => setShowModalKonfirmasi(false)}
        onPressAction={hadleDeleteItem}
      />

      {/* Bottom Action */}
      <BottomActionLocation
        data={initialData}
        btnCetakLabel={() => handleCetakLabel()}
        btnAction={() => handleBottomAction()}
      />

      <ModalPilihLabel
        visible={showModalPilihLabel}
        onRequestClose={() => setShowModalPilihLabel(false)}
        onPressAction={i => pushToPrint(i)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  textBlack: {
    color: Globalstyle.blackColor,
  },
});
