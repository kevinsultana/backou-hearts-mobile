import {SafeAreaView, StyleSheet, View} from 'react-native';
import React, {useContext, useState} from 'react';
import HeaderBar from '../../components/HeaderBar/HeaderBar';
import PackingStats from '../../components/PackingStats/PackingStats';
import BottomAction from '../../components/BottomAction/BottomAction';
import LabelPreview from '../../components/LabelPreview/LabelPreview';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';
import ModalKonfirmasi from '../../components/ModalKonfirmasi/ModalKonfirmasi';
import ModalKonfirmasiSukses from '../../components/ModalKonfirmasiSukses/ModalKonfirmasiSukses';
import {isAxiosError} from 'axios';
import {GlobalContext} from '../../context/GlobalContext';
import SkeletonLoaderLabelPacking from '../../components/SkeletonLoader/SkeletonLoaderLabelPacking';
import EncryptedStorage from 'react-native-encrypted-storage';
import BaseApi from '../../API/BaseApi';
import jestConfig from '../../../jest.config';
import Toast from 'react-native-toast-message';

export default function PreviewQRCode({navigation, route}) {
  const {
    processPackingData,
    dataItems,
    pickingSummaryData,
    dataPacking,
    completedData,
  } = route.params || {};

  const date = new Date();
  const formatDate = date.toISOString().split('T')[0];

  const [loading, setLoading] = useState(true);
  const [loadingAPI, setLoadingAPI] = useState(false);
  setTimeout(() => setLoading(false), 2000);

  const [modalSubmit, setModalSubmit] = useState(null);
  const [modalSukses, setModalSukses] = useState(false);

  // const [timeStampSubmit, setTimeStampSubmit] = useState('');

  const {setResponApiInsert, userProfile, timeStampCreate} =
    useContext(GlobalContext);

  // console.log(JSON.stringify(userProfile[0].EmployeeName, null, 2));

  // console.log(todaysDate);
  // const num = Math.floor(Math.random() * 100) + 1;
  // console.log(num);
  // console.log('completedData', JSON.stringify(completedData, null, 2));
  // console.log(JSON.stringify(userProfile, null, 2));

  // function getFormattedTimestamp() {
  //   const now = new Date();

  //   const year = now.getFullYear();
  //   const month = String(now.getMonth() + 1).padStart(2, '0'); // bulan 0-11
  //   const day = String(now.getDate()).padStart(2, '0');

  //   const hours = String(now.getHours()).padStart(2, '0');
  //   const minutes = String(now.getMinutes()).padStart(2, '0');
  //   const seconds = String(now.getSeconds()).padStart(2, '0');

  //   return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
  // }

  const timeStampSubmit = new Date();

  const paramApiUnotek = completedData.map((item, index) => {
    return {
      ContactName: item.NamaKontak,
      ContactPhone: item.NomorKontak,
      DeliveryAddress: item.AlamatPengiriman,
      DeliveryDate: item.TanggalPengiriman,
      DeliveryMethod: item.MetodePengiriman,
      Eta: item.ETA,
      ExpeditionCode: item.ExpedisiCode,
      ExpeditionName: item.Expedisi,
      ItemPacking: item.ItemPacked.map(packing => ({
        ItemCode: packing.ItemCode,
        ItemName: packing.ItemName,
        PickingListNo: packing.PickingListNo,
        Qty: packing.Qty.toString(),
      })),
      PackingListDate: formatDate,
      Remark: item.Keterangan,
      SalesOrderNo: pickingSummaryData[0].SoDocNo,
      SenderAddress: item.AlamatPengirim,
      Weight: item.Berat,
      ChangeUserName: userProfile[0].EmployeeName,
      CreatedAt: timeStampCreate,
      SubmitedAt: timeStampSubmit,
    };
  });

  // console.log(JSON.stringify(paramApiUnotek, null, 2));

  const submit = async () => {
    setLoadingAPI(true);
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      // console.log(userToken);
      const response = await BaseApi.post(
        '/insert-packing-list',
        paramApiUnotek,
        {
          headers: {Authorization: `bearer ${userToken.accessToken}`},
        },
      );
      const fetchedData = response.data.InsertPackingListResult;
      // console.log('response', JSON.stringify(fetchedData, null, 2));
      if (fetchedData.Status !== '200') {
        Toast.show({type: 'error', text1: 'Gagal mengirim data.'});
        throw new Error(fetchedData.Message);
      }
      setResponApiInsert(fetchedData);
      setModalSubmit(false);
      setModalSukses(true);
      setLoadingAPI(false);
    } catch (error) {
      setLoadingAPI(false);
      console.error(error);
      Toast.show({type: 'error', text1: 'Gagal mengirim data.'});
      if (isAxiosError(error)) {
        console.error(
          'error axios',
          JSON.stringify(error.response.data, null, 2),
        );
      }
    }
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: Globalstyle.whiteColor}}>
      <HeaderBar onPress={() => navigation.goBack()} />

      <View
        style={{
          marginTop: wp(5),
          marginBottom: wp(2),
          marginHorizontal: wp(6.5),
        }}>
        <PackingStats currentStep={5} />
      </View>

      {/* <PrintLabelItem /> */}
      <View style={{flex: 1, marginHorizontal: wp(4)}}>
        {loading ? (
          <SkeletonLoaderLabelPacking />
        ) : (
          <LabelPreview
            processPackingData={completedData}
            // packingSummaryData={packingSummaryData}
            pickingSummaryData={pickingSummaryData}
            completedData={completedData}
            saveImage={false}
          />
        )}
      </View>

      <View style={{marginHorizontal: wp(4), marginVertical: wp(3.5)}}>
        <BottomAction
          backBtn={true}
          textAction={'Submit'}
          onPressBackBtn={() => navigation.goBack()}
          onPress={() => {
            setModalSubmit(true);
          }}
        />
      </View>

      <View>
        <ModalKonfirmasi
          actionBtnTitle={'Ya, Lanjut'}
          loadingAPI={loadingAPI}
          message={
            'Apakah Anda Yakin Ingin Menyimpan Data Ini? Pastikan semua informasi sudah benar dan sesuai'
          }
          visible={modalSubmit}
          onPressVisible={() => setModalSubmit(false)}
          onPressConfirm={() => {
            submit();
          }}
        />
      </View>

      <View>
        <ModalKonfirmasiSukses
          title={'Sukses'}
          visible={modalSukses}
          onPressVisible={() => setModalSukses(false)}
          message={
            'Data Berhasil Tersimpan Bisa Melanjutkan Proses Print QR Code'
          }
          actionBtnTitle={'Preview QR Code'}
          onPressConfirm={() => {
            setModalSukses(false);
            navigation.navigate('PrintPackagingLabel', {
              processPackingData: processPackingData,
              dataItems: dataItems,
              pickingSummaryData: pickingSummaryData,
              dataPacking: dataPacking,
              // packingSummaryData: packingSummaryData,
              completedData: completedData,
            });
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
