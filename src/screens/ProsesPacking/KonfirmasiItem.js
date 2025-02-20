import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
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
  1;
  const {checkedItemsData} = route.params || [];
  const [loadingData, setLoadingData] = useState(false);
  const [pickingData, setPickingData] = useState([]);
  const [originalData, setOriginalData] = useState([]);
  // console.log(JSON.stringify(pickingData, null, 2));

  const date = new Date();
  const todaysDate = date.toISOString().split('T')[0];

  const GetPickingListData = async () => {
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
        ConfirmItemQty: Number(item.SupplyQty) - Number(item.PackingQty),
      }));
      const filterPRData = combinedResults.filter(item => item.PR !== 'True');
      const filterSupplyZero = filterPRData.filter(
        item => Number(item.SupplyQty) !== 0,
      );
      const filterConfirmQty = filterSupplyZero.filter(
        item => item.ConfirmItemQty !== 0,
      );

      setPickingData(filterConfirmQty);
      setOriginalData(filterConfirmQty);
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

  const handleUpdateQuantity = (itemCode, pickingListDocNo, newQuantity) => {
    const updatedPickingData = pickingData.map(item =>
      item.ItemCode === itemCode && item.PickingListDocNo === pickingListDocNo
        ? {...item, ConfirmItemQty: newQuantity}
        : item,
    );
    setPickingData(updatedPickingData);
    setOriginalData(updatedPickingData);
  };

  const [modalFilter, setModalFilter] = useState(false);
  const [modalKonfirmasi, setModalKonfirmasi] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filterDataBySearch = query => {
    setSearchQuery(query);
    if (query) {
      const matched = [];
      const unmatched = [];
      originalData.forEach(item => {
        const isMatch =
          item.PickingListDocNo.toLowerCase().includes(query.toLowerCase()) ||
          item.ItemCode.toLowerCase().includes(query.toLowerCase()) ||
          item.ItemName.toLowerCase().includes(query.toLowerCase()) ||
          item.LocationCode.toLowerCase().includes(query.toLowerCase());
        if (isMatch) {
          matched.push(item);
        }
      });
      setPickingData([...matched, ...unmatched]);
    } else {
      setPickingData([...originalData]);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{flex: 1}}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}>
      <SafeAreaView style={{backgroundColor: 'white', flex: 1}}>
        <HeaderBar onPress={() => navigation.goBack()} />

        {/* Packing Stats */}
        <View
          style={{
            marginTop: wp(5),
            marginBottom: wp(3),
            marginHorizontal: wp(6.5),
          }}>
          <PackingStats currentStep={2} />
        </View>

        {/* SearchBar */}
        <View
          style={{
            marginHorizontal: wp(4),
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <View style={{flex: 1}}>
            <SearchBar
              editable={!loadingData}
              value={searchQuery}
              onChangeText={filterDataBySearch}
            />
          </View>
        </View>

        {/* Modal Filter */}
        <View>
          <ModalFilter
            visible={modalFilter}
            onPressVisible={() => setModalFilter(false)}
          />
        </View>

        {/* Data Konfirmasi Item */}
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

        {/* Bottom Action – hanya tampil jika ada data (pickingData tidak kosong) */}
        {pickingData.length > 0 && (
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
                filterDataBySearch('');
                setModalKonfirmasi(true);
              }}
              textAction={'Next'}
              Arrow={true}
              disabled={isDisabled}
            />
          </View>
        )}

        {/* Modal Konfirmasi */}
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
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({});
