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
  // console.log('dataItems', JSON.stringify(dataItems, null, 2));
  //
  // console.log(
  //   'processPackingData',
  //   JSON.stringify(processPackingData, null, 2),
  // );
  // console.log(
  //   'pickingSummaryData',
  //   JSON.stringify(pickingSummaryData, null, 2),
  // );
  // console.log('dataPacking', JSON.stringify(dataPacking, null, 2));
  const date = new Date();
  const todaysDate = date.toISOString().split('T')[0];
  // console.log('date', date);

  // const [packingSummaryData, setPackingSummaryData] = useState([]);
  const [loading, setLoading] = useState(true);
  setTimeout(() => setLoading(false), 2000);

  // console.log(
  //   'packingSummaryData',
  //   JSON.stringify(packingSummaryData, null, 2),
  // );

  // const getPackingSummaryData = async () => {
  //   const SoDocNo = pickingSummaryData[0].SoDocNo;
  //   // console.log('PackingListDocNo', PackingListDocNo);
  //   try {
  //     const response = await APIURL.post(
  //       '/packinglistsummary/list',
  //       {
  //         CompanyCode: '102041000',
  //         StartDate: '2024-12-01',
  //         EndDate: todaysDate,
  //         LastUpdateDate: '',
  //         PackListDocNo: '',
  //         PackListSysNo: '',
  //         SoDocNo: SoDocNo,
  //         SoSysNo: '',
  //         WhsGroup: '',
  //         WhsCode: '',
  //         ProfitCenter: '',
  //         Status: '',
  //         DealerRepCode: '',
  //         DeliveryStatus: '',
  //         ExternalApp: 'Mobile-Pack',
  //         UserInfo: [APIUserInfo],
  //       },
  //       {
  //         headers: {
  //           id: 'hmsi',
  //           Pwd: 'hmsi:hmsipassword123',
  //           ProcFlag: 'GetPackingListSummaryRegister',
  //         },
  //       },
  //     );
  //     setPackingSummaryData(response.data.GetPackingListSummaryRegisterResult);
  //   } catch (error) {
  //     if (isAxiosError(error)) {
  //       console.log('error axios', error.response.data);
  //     }
  //     console.log(error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   getPackingSummaryData();
  // }, []);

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
      console.log('response', response.data.InsertPackingListResult);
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

      <View style={{flex: 1, marginHorizontal: wp(4)}}>
        {/* <PrintLabelItem /> */}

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
