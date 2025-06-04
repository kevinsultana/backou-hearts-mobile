import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useContext, useState} from 'react';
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

export default function LihatDetailItem({navigation, route}) {
  const {item} = route.params;

  const [showModalKonfirmasi, setShowModalKonfirmasi] = useState(false);
  const [showModalPilihLabel, setShowModalPilihLabel] = useState(false);

  const handleCetakLabel = () => {
    if (item.QtyOnHand === '.00') {
      navigation.navigate('PreviewPrinter', {
        selectedOption: 'Label Lokasi',
        selectedData: [item],
      });
    } else if (item.ItemCode === '') {
      navigation.navigate('PreviewPrinter', {
        selectedOption: 'Label Lokasi',
        selectedData: [item],
      });
    } else if (item.ItemCode !== '' && item.QtyOnHand !== '.00') {
      setShowModalPilihLabel(true);
    }
  };

  const pushToPrint = selectedOption => {
    setShowModalPilihLabel(false);

    navigation.navigate('PreviewPrinter', {
      selectedOption: selectedOption,
      selectedData: [item],
    });
  };

  const handleBottomAction = () => {
    if (item.QtyOnHand === '.00') {
      navigation.navigate('UbahTambahanItem', {item: item});
    } else if (item.ItemCode === '') {
      navigation.navigate('UbahTambahanItem', {item: item});
    } else if (item.ItemCode !== '' && item.QtyOnHand !== '.00') {
      navigation.navigate('UbahPindahItem', {item: item});
    }
  };

  // console.log(JSON.stringify(item, null, 2));
  const {userProfile} = useContext(GlobalContext);
  const dataApi = {
    CompanyCode: `${item.CompanyCode}`,
    ItemCode: `${item.ItemCode}`,
    WhGroup: `${item.WarehouseGroup}`,
    WhCode: `${item.WarehouseCode}`,
    FromLocationCode: `${item.LocationCode}`,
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

  const submitDeleteItem = async () => {
    try {
      const response = await axios.post(
        'https://apitest.hinodms.co.id/Request.ashx',
        dataApi,
        {
          headers: {
            Id: 'hmsi',
            Pwd: 'hmsi:hmsipassword123',
            ProcFlag: 'ItemWarehouseLocation',
            'Content-Type': 'application/json',
          },
        },
      );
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

  return (
    <SafeAreaView style={Globalstyle.safeAreaViewBackground}>
      <HeaderBar
        onPress={() => navigation.goBack()}
        title="Item Location Maintenance"
      />

      {/* detail item container */}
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
              Details Lokasi
            </Text>
            {item.QtyAvailable === '.00' &&
              item.ItemName !== '' &&
              item.QtyOnHand === '.00' && (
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
            <DataDetailItem data={item} />
          </View>
        </View>
      </View>

      {/* Modal Konfirmasi */}
      <ModalKonfirmasi
        visible={showModalKonfirmasi}
        onRequestClose={() => setShowModalKonfirmasi(false)}
        onPressAction={hadleDeleteItem}
      />

      {/* Bottom Action */}
      <BottomActionLocation
        data={item}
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
