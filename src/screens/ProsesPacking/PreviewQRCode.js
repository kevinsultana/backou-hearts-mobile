import {ActivityIndicator, SafeAreaView, StyleSheet, View} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import HeaderBar from '../../components/HeaderBar/HeaderBar';
import PackingStats from '../../components/PackingStats/PackingStats';
import BottomAction from '../../components/BottomAction/BottomAction';
import LabelPreview from '../../components/LabelPreview/LabelPreview';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';
import ModalKonfirmasi from '../../components/ModalKonfirmasi/ModalKonfirmasi';
import ModalKonfirmasiSukses from '../../components/ModalKonfirmasiSukses/ModalKonfirmasiSukses';
import APIURL from '../../API/APIURL';
import APIUserInfo from '../../API/APIUserInfo';
import axios, {isAxiosError} from 'axios';
import {GlobalContext} from '../../context/GlobalContext';
import SkeletonLoaderLabelPacking from '../../components/SkeletonLoader/SkeletonLoaderLabelPacking';
import EncryptedStorage from 'react-native-encrypted-storage';
import BaseApi from '../../API/BaseApi';

export default function PreviewQRCode({navigation, route}) {
  const {
    processPackingData,
    dataItems,
    pickingSummaryData,
    dataPacking,
    completedData,
  } = route.params || {};

  const date = new Date();

  const [loading, setLoading] = useState(true);
  setTimeout(() => setLoading(false), 2000);

  const [modalSubmit, setModalSubmit] = useState(null);
  const [modalSukses, setModalSukses] = useState(false);

  const {userProfile, userLogin, setResponApiInsert} =
    useContext(GlobalContext);
  // console.log(todaysDate);
  const num = Math.floor(Math.random() * 100) + 1;
  // console.log(num);
  // console.log('completedData', JSON.stringify(completedData, null, 2));
  // console.log(JSON.stringify(userProfile, null, 2));
  const dataApiInsert = completedData.map((item, index) => {
    return {
      CompanyCode: userProfile[0].CompanyCode, // token
      ContactName: item.NamaKontak,
      ContactPhone: item.NomorKontak,
      CreationUserId: userProfile[0].EmployeeNo, // token
      CreationUserName: userProfile[0].EmployeeName, // token
      DeliveryAddress: item.AlamatPengiriman,
      DeliveryDate: item.TanggalPengiriman,
      DeliveryMethod: item.MetodePengiriman,
      DeliveryStatus: 'On Prepared',
      Eta: item.ETA,
      ExpeditionCode: item.ExpedisiCode,
      ExpeditionName: item.Expedisi,
      ItemPacking: item.ItemPacked.map(packing => ({
        PickingListNo: packing.PickingListNo,
        ItemName: packing.ItemName,
        ItemCode: packing.ItemCode,
        Qty: packing.Qty.toString(), // Mengubah Qty menjadi string
      })),
      ModifiedUserId: userProfile[0].EmployeeNo, // token
      ModifiedUserName: userProfile[0].EmployeeName, // token
      PackingListDate: date,
      Remark: item.Keterangan,
      SalesOrderNo: pickingSummaryData[0].SoDocNo,
      SenderAddress: item.AlamatPengirim,
      Sequence: `${num + index}`,
      Weight: item.Berat,
      ExternalApp: 'Mobile-Pack',
    };
  });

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
        Qty: packing.Qty.toString(), // Mengubah Qty menjadi string
      })),
      PackingListDate: date,
      Remark: item.Keterangan,
      SalesOrderNo: pickingSummaryData[0].SoDocNo,
      SenderAddress: item.AlamatPengirim,
      Weight: item.Berat,
      ExternalApp: 'Mobile-Pack',
    };
  });

  // console.log('dataApiInsert', JSON.stringify(dataApiInsert, null, 2));

  // console.log('dataApiInsert', JSON.stringify(dataApiInsert, null, 2));

  // const submit = async () => {
  //   try {
  //     const token = await EncryptedStorage.getItem('token');
  //     const userToken = JSON.parse(token);
  //     // console.log(userToken);
  //     const response = await BaseApi.post('/insert-packing-list', {
  //       params: {dataApiInsert},
  //       headers: {Authorization: `bearer ${userToken.accessToken}`},
  //     });
  //     console.log('response', response.data);
  //   } catch (error) {
  //     if (isAxiosError(error)) {
  //       console.log('error axios', JSON.stringify(error.response, null, 2));
  //     }
  //   }
  // };

  const submit = async () => {
    try {
      const userInfo = await EncryptedStorage.getItem('userLoginInfo');
      const userLogin = JSON.parse(userInfo);

      const response = await axios.post(
        'http://apitest.hinodms.co.id/Request.ashx',
        {
          data: dataApiInsert,
          UserInfo: [
            {
              LoginID: userLogin.employeeNo,
              Password: userLogin.password,
            },
          ],
        },
        {
          headers: {
            Id: 'hmsi',
            Pwd: 'hmsi:hmsipassword123',
            ProcFlag: 'InsertPackingList',
            'Content-Type': 'application/json',
          },
        },
      );
      console.log('response Api Insert', response.data.InsertPackingListResult);
      const responApiInsert = response.data.InsertPackingListResult;
      if (responApiInsert.Status !== '200') {
        throw new Error(responApiInsert.Message);
      }
      setResponApiInsert(response.data.InsertPackingListResult);
      setModalSubmit(false);
      setModalSukses(true);
    } catch (error) {
      console.log(error);
      if (isAxiosError(error)) {
        console.error('Axios Error:', error.response?.data || error.message);
      } else {
        console.error('Error:', error.message);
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
