import {ActivityIndicator, SafeAreaView, StyleSheet, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import HeaderBar from '../components/HeaderBar/HeaderBar';
import PackingStats from '../components/PackingStats/PackingStats';
import BottomAction from '../components/BottomAction/BottomAction';
import LabelPreview from '../components/LabelPreview/LabelPreview';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Globalstyle from '../style/globalstyle';
import ModalKonfirmasi from '../components/ModalKonfirmasi/ModalKonfirmasi';
import ModalKonfirmasiSukses from '../components/ModalKonfirmasiSukses/ModalKonfirmasiSukses';
import APIURL from '../API/APIURL';
import APIUserInfo from '../API/APIUserInfo';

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

  const [packingSummaryData, setPackingSummaryData] = useState([]);
  const [loading, setLoading] = useState(true);

  // console.log(
  //   'packingSummaryData',
  //   JSON.stringify(packingSummaryData, null, 2),
  // );

  const getPackingSummaryData = async () => {
    const SoDocNo = pickingSummaryData[0].SoDocNo;
    // console.log('PackingListDocNo', PackingListDocNo);
    try {
      const response = await APIURL.post(
        '/packinglistsummary/list',
        {
          CompanyCode: '102041000',
          StartDate: '2024-12-01',
          EndDate: todaysDate,
          LastUpdateDate: '',
          PackListDocNo: '',
          PackListSysNo: '',
          SoDocNo: SoDocNo,
          SoSysNo: '',
          WhsGroup: '',
          WhsCode: '',
          ProfitCenter: '',
          Status: '',
          DealerRepCode: '',
          DeliveryStatus: '',
          ExternalApp: 'Mobile-Pack',
          UserInfo: [APIUserInfo],
        },
        {
          headers: {
            id: 'hmsi',
            Pwd: 'hmsi:hmsipassword123',
            ProcFlag: 'GetPackingListSummaryRegister',
          },
        },
      );
      setPackingSummaryData(response.data.GetPackingListSummaryRegisterResult);
    } catch (error) {
      if (isAxiosError(error)) {
        console.log('error axios', error.response.data);
      }
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPackingSummaryData();
  }, []);

  const [modalSubmit, setModalSubmit] = useState(null);
  const [modalSukses, setModalSukses] = useState(false);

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
          <ActivityIndicator
            animating={true}
            size="large"
            color={Globalstyle.redColor}
          />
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
            setModalSubmit(false);
            setModalSukses(true);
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
            setModalSubmit(false);
            setModalSukses(false);
            navigation.navigate('PrintPackagingLabel', {
              processPackingData: processPackingData,
              dataItems: dataItems,
              pickingSummaryData: pickingSummaryData,
              dataPacking: dataPacking,
              packingSummaryData: packingSummaryData,
              completedData: completedData,
            });
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
