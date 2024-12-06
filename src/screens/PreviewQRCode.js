import {SafeAreaView, StyleSheet, View} from 'react-native';
import React, {useState} from 'react';
import HeaderBar from '../components/HeaderBar/HeaderBar';
import PackingStats from '../components/PackingStats/PackingStats';
import BottomAction from '../components/BottomAction/BottomAction';
import LabelPreview from '../components/LabelPreview/LabelPreview';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Globalstyle from '../style/globalstyle';
import ModalKonfirmasi from '../components/ModalKonfirmasi/ModalKonfirmasi';
import ModalKonfirmasiSukses from '../components/ModalKonfirmasiSukses/ModalKonfirmasiSukses';

export default function PreviewQRCode({navigation, route}) {
  const dataItems = route.params || [];
  // console.log('previewQRCODE', JSON.stringify(dataItems.data, null, 2));

  const [modalSubmit, setModalSubmit] = useState(false);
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
        <LabelPreview data={dataItems.data} saveImage={false} />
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
            // setModalSubmit(false);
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
            navigation.navigate('PrintPackagingLabel', {data: dataItems.data});
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
