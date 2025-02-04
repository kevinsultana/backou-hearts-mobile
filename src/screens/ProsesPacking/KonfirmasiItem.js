import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import HeaderBar from '../../components/HeaderBar/HeaderBar';
import PackingStats from '../../components/PackingStats/PackingStats';
import SearchBar from '../../components/SearchBar/SearchBar';
import ModalFilter from '../../components/ModalFilter/ModalFilter';
import IconFilter from '../../components/IconFilter/IconFilter';
import Gap from '../../components/Gap';
import DataKonfirmasiItem from '../../components/DataKonfirmasiItem/DataKonfirmasiItem';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import BottomAction from '../../components/BottomAction/BottomAction';
import ModalKonfirmasi from '../../components/ModalKonfirmasi/ModalKonfirmasi';
import APIURL from '../../API/APIURL';
import APIUserInfo from '../../API/APIUserInfo';
import Globalstyle from '../../style/globalstyle';
import {isAxiosError} from 'axios';
import SkeletonLoaderConfirmItem from '../../components/SkeletonLoader/SkeletonLoaderConfirmItem';
import BaseApi from '../../API/BaseApi';
import EncryptedStorage from 'react-native-encrypted-storage';
export default function KonfirmasiItem({navigation, route}) {
  const {checkedItemsData} = route.params || [];
  const [loadingData, setLoadingData] = useState(false);
  const [pickingData, setPickingData] = useState([]);

  const date = new Date();
  const todaysDate = date.toISOString().split('T')[0];

  // console.log('picking data', JSON.stringify(pickingData, null, 2));
  // console.log('checkedItemsData', JSON.stringify(checkedItemsData, null, 2));

  const GetPickingListData = async data => {
    setLoadingData(true);
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      const responses = await Promise.all(
        checkedItemsData.map(async item => {
          const response = await BaseApi.get('/picking-list-register', {
            params: {
              picking_list_sys_no: item.PickingListSysNo,
            },
            headers: {Authorization: `bearer ${userToken.accessToken}`},
          });
          return response.data.picking_list_register
            .GetPickingListRegisterResult;
        }),
      );

      const combinedResults = responses.flat().map(item => ({
        ...item,
        ConfirmItemQty:
          Math.floor(item.SupplyQty) - Math.floor(item.PackingQty),
      }));
      const filterPRData = combinedResults.filter(item => item.PR !== 'True');
      setPickingData(filterPRData);
      setLoadingData(false);
    } catch (error) {
      setLoadingData(false);

      if (isAxiosError(error)) {
        console.log('error axios', error.response?.data);
      }
      console.log(error);
    }
  };

  useEffect(() => {
    GetPickingListData();
  }, []);

  // const GetPickingListData = async data => {
  //   setLoadingData(true);
  //   try {
  //     const responses = await Promise.all(
  //       checkedItemsData.map(async item => {
  //         const response = await APIURL.post(
  //           '/pickinglist/list',
  //           {
  //             CompanyCode: '102041000',
  //             StartDate: '',
  //             EndDate: '',
  //             LastUpdateDate: '2015-01-01',
  //             PickingListDocNo: '',
  //             PickingListSysNo: item.PickingListSysNo,
  //             SoDocNo: '',
  //             SoSysNo: '',
  //             SoStatus: '20',
  //             WhsGroup: '',
  //             WhsCode: '',
  //             ProfitCenter: '',
  //             Status: '20',
  //             DealerRepCode: '',
  //             UserInfo: [APIUserInfo],
  //           },
  //           {
  //             headers: {
  //               id: 'hmsi',
  //               Pwd: 'hmsi:hmsipassword123',
  //               ProcFlag: 'GetPickingListRegister',
  //             },
  //           },
  //         );
  //         return response.data.GetPickingListRegisterResult;
  //       }),
  //     );

  //     const combinedResults = responses.flat().map(item => ({
  //       ...item,
  //       ConfirmItemQty:
  //         Math.floor(item.SupplyQty) - Math.floor(item.PackingQty),
  //     }));
  //     const filterPRData = combinedResults.filter(item => item.PR !== 'True');
  //     // console.log('filterPRData', JSON.stringify(filterPRData, null, 2));
  //     setPickingData(filterPRData);
  //     setLoadingData(false);
  //   } catch (error) {
  //     setLoadingData(false);

  //     if (isAxiosError(error)) {
  //       console.log('error axios', error.response?.data);
  //     }
  //     console.log(error);
  //   }
  // };

  // useEffect(() => {
  //   GetPickingListData();
  // }, []);

  const [isDisabled, setIsDisabled] = useState(false);

  const checkAllItemsConfirmed = () => {
    const allItemsConfirmed = pickingData.every(
      item => item.ConfirmItemQty > 0,
    );
    setIsDisabled(!allItemsConfirmed);
  };

  useEffect(() => {
    checkAllItemsConfirmed();
  }, [pickingData]);

  const handleUpdateQuantity = (itemCode, newQuantity) => {
    const updatedPickingData = pickingData.map(item =>
      item.ItemCode === itemCode
        ? {...item, ConfirmItemQty: newQuantity}
        : item,
    );
    setPickingData(updatedPickingData);
  };

  const [modalFilter, setModalFilter] = useState(false);
  const [modalKonfirmasi, setModalKonfirmasi] = useState(false);

  return (
    <SafeAreaView style={{backgroundColor: 'white', flex: 1}}>
      <HeaderBar onPress={() => navigation.goBack()} />

      {/*    pakcing stats */}
      <View
        style={{
          marginTop: wp(5),
          marginBottom: wp(3),
          marginHorizontal: wp(6.5),
        }}>
        <PackingStats currentStep={2} />
      </View>

      {/* serachbar */}
      <View
        style={{
          marginHorizontal: wp(4),
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        <View style={{flex: 1}}>
          <SearchBar />
        </View>
        <Gap width={wp(1.5)} />
        <View style={{marginLeft: wp(3), marginRight: wp(1)}}>
          <IconFilter onPress={() => setModalFilter(true)} />
        </View>
      </View>

      {/* modal filter */}
      <View>
        <ModalFilter
          visible={modalFilter}
          onPressVisible={() => setModalFilter(false)}
        />
      </View>

      {/* data konfirmasi Item */}
      <View style={{marginHorizontal: wp(4), flex: 1}}>
        {loadingData && (
          <View>
            <Gap height={wp(2)} />
            <SkeletonLoaderConfirmItem />
          </View>
        )}
        <DataKonfirmasiItem
          onUpdateQuantity={handleUpdateQuantity}
          data={pickingData}
        />
      </View>

      {/* Bottom Action */}
      <View
        style={{
          height: hp(9),
          backgroundColor: 'white',
          paddingHorizontal: wp(4),
          paddingVertical: hp(1.5),
        }}>
        <BottomAction
          checkBox={false}
          textTotal={false}
          backBtn={true}
          onPressBackBtn={() => navigation.goBack()}
          onPress={() => {
            setModalKonfirmasi(true);
          }}
          textAction={'Next'}
          Arrow={true}
          disabled={isDisabled}
        />
      </View>

      {/* modal Konfirmasi */}
      <ModalKonfirmasi
        actionBtnTitle={'Ya, Konfirm'}
        message={
          'Apabila Anda Yakin Telah Mengambil Seluruh Item Yang Ada Pada Dokumen'
        }
        onPressConfirm={() => {
          setModalKonfirmasi(false);
          navigation.navigate('Konsolidasi', {
            pickingListRegister: pickingData,
            pickingSummaryData: checkedItemsData,
          });
        }}
        visible={modalKonfirmasi}
        onPressVisible={() => {
          setModalKonfirmasi(false);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
