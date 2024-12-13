import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import HeaderBar from '../components/HeaderBar/HeaderBar';
import PackingStats from '../components/PackingStats/PackingStats';
import SearchBar from '../components/SearchBar/SearchBar';
import ModalFilter from '../components/ModalFilter/ModalFilter';
import IconFilter from '../components/IconFilter/IconFilter';
import Gap from '../components/Gap';
import DataKonfirmasiItem from '../components/DataKonfirmasiItem/DataKonfirmasiItem';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import BottomAction from '../components/BottomAction/BottomAction';
import ModalKonfirmasi from '../components/ModalKonfirmasi/ModalKonfirmasi';
import APIURL from '../API/APIURL';
import APIUserInfo from '../API/APIUserInfo';
import Globalstyle from '../style/globalstyle';
import {isAxiosError} from 'axios';

export default function KonfirmasiItem({navigation, route}) {
  const {checkedItemsData} = route.params || [];
  const [updatedItems, setUpdatedItems] = useState([]);

  // console.log(
  //   'Updated Items in KonfirmasiItem:',
  //   JSON.stringify(updatedItems, null, 2),
  // );
  // console.log(JSON.stringify(pickingData, null, 2));
  // console.log('checkedItemsData', JSON.stringify(checkedItemsData, null, 2));

  const totalPickingItem = checkedItemsData.reduce(
    (total, item) => total + Math.floor(item.TotalSupplyQty),
    0,
  );

  const totalConfirmItem = updatedItems.reduce(
    (total, item) => total + Math.floor(item.ConfirmItemQty),
    0,
  );

  const date = new Date();
  const todaysDate = date.toISOString().split('T')[0];

  const lastWeek = new Date(date);
  lastWeek.setDate(lastWeek.getDate() - 7);
  const lastWeekDate = lastWeek.toISOString().split('T')[0];

  const [loadingData, setLoadingData] = useState(false);
  const [pickingData, setPickingData] = useState([]);

  const GetPickingListData = async data => {
    setLoadingData(true);

    try {
      // Gunakan Promise.all untuk menjalankan panggilan API paralel
      const responses = await Promise.all(
        checkedItemsData.map(async item => {
          const response = await APIURL.post(
            '/pickinglist/list',
            {
              CompanyCode: '104040000',
              StartDate: lastWeekDate,
              EndDate: todaysDate,
              LastUpdateDate: '',
              PickingListDocNo: item.PickingListDocNo,
              PickingListSysNo: '',
              SoDocNo: '',
              SoSysNo: '',
              WhsGroup: '',
              WhsCode: '',
              ProfitCenter: '',
              Status: '',
              DealerRepCode: '',
              UserInfo: [APIUserInfo],
            },
            {
              headers: {
                id: 'hmsi',
                Pwd: 'hmsi:hmsipassword123',
                ProcFlag: 'GetPickingListRegister',
              },
            },
          );
          return response.data.GetPickingListRegisterResult;
        }),
      );

      const combinedResults = responses.flat();
      setPickingData(combinedResults);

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

  const handleUpdateQuantity = updatedItem => {
    setUpdatedItems(prevItems => {
      const existingItemIndex = prevItems.findIndex(
        item => item.ItemCode === updatedItem.ItemCode,
      );

      if (existingItemIndex >= 0) {
        const newItems = [...prevItems];
        newItems[existingItemIndex] = updatedItem;
        return newItems;
      } else {
        return [...prevItems, updatedItem];
      }
    });
  };

  const [modalFilter, setModalFilter] = useState(false);
  const [modalKonfirmasi, setModalKonfirmasi] = useState(false);

  return (
    <SafeAreaView style={{backgroundColor: 'white', flex: 1}}>
      <HeaderBar onPress={() => navigation.goBack()} />

      {/* pakcing stats */}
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
            <Gap height={wp(10)} />
            <ActivityIndicator size={'large'} color={Globalstyle.redColor} />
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
          disabled={totalPickingItem <= totalConfirmItem ? false : true}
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
            dataItems: updatedItems,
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
