import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import React, {useContext, useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import HeaderBar from '../../components/HeaderBar/HeaderBar';
import LabelPreview from '../../components/LabelPreview/LabelPreview';
import Globalstyle from '../../style/globalstyle';
import BottomAction from '../../components/BottomAction/BottomAction';
import ModalPrinterSelect from '../../components/ModalPrinterSelect/ModalPrinterSelect';
import ModalKonfirmasiSukses from '../../components/ModalKonfirmasiSukses/ModalKonfirmasiSukses';
import RNFS from 'react-native-fs';
import {BluetoothTscPrinter} from 'react-native-bluetooth-escpos-printer';
import {GlobalContext} from '../../context/GlobalContext';

export default function PrintPackagingLabel({navigation, route}) {
  const {
    processPackingData,
    dataItems,
    pickingSummaryData,
    dataPacking,
    packingSummaryData,
    completedData,
  } = route.params || {};

  //   console.log('print lsbrl', JSON.stringify(dataItems.data, null, 2));
  // console.log(
  //   'picking summary data',
  //   JSON.stringify(pickingSummaryData, null, 2),
  // );

  const [modalPrinterSelect, setModalPrinterSelect] = useState(false);
  const [modalProsesPrint, setModalProsesPrint] = useState(false);

  const [labelPrint, setLabelPrint] = useState('');
  // console.log('labelPrint', labelPrint);

  const handleDataImagePrint = data => {
    setLabelPrint(data); // Simpan data dari child
    // console.log('Base64 Image:', data); // Lihat data Base64
  };

  // console.log('labelPrint', labelPrint);
  //  ["file:///data/user/0/com.hinoapps/cache/ReactNative-snapshot-image5500822238113053443.png"]

  const printAllLabel = async () => {
    if (!labelPrint || labelPrint.length === 0) {
      Alert.alert('Error', 'Tidak ada gambar yang tersimpan.');
      return;
    }
    try {
      for (const filePath of labelPrint) {
        if (filePath) {
          const base64Image = await RNFS.readFile(filePath, 'base64');

          const option = {
            width: 100,
            height: 102,
            Gap: 1,
            direction: BluetoothTscPrinter.DIRECTION.FORWARD,
            reference: [0, 0],
            tear: BluetoothTscPrinter.TEAR.ON,
            sound: 1,
            image: [
              {
                x: 0,
                y: 0,
                mode: BluetoothTscPrinter.BITMAP_MODE.OR,
                width: 800,
                image: base64Image,
              },
            ],
          };
          await BluetoothTscPrinter.printLabel(option);
          console.log('Label printed successfully.');
        } else {
          console.log('File path is empty.');
        }
      }
      console.log('All labels printed successfully.');
    } catch (error) {
      console.error('Error printing label:', error);
    }
  };

  // console.log('packingSummaryData', packingSummaryData);
  const responApiInsert = useContext(GlobalContext);

  const newPackListDocNo = responApiInsert.responApiInsert.Data.map(item => {
    return item.PackingListDocNo;
  });

  const {userPrivilege} = useContext(GlobalContext);

  const privilegePacking = userPrivilege?.menus.find(
    menu => menu.menu_name === 'PACKING',
  );

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: Globalstyle.whiteColor}}>
      <HeaderBar />
      <View style={{marginTop: wp(5), marginHorizontal: wp(4), flex: 1}}>
        <LabelPreview
          dataImagePrint={handleDataImagePrint}
          processPackingData={completedData}
          packingSummaryData={packingSummaryData}
          pickingSummaryData={pickingSummaryData}
          saveImage={true}
          newPackListDocNo={newPackListDocNo}
        />
      </View>
      <View style={{marginHorizontal: wp(4), marginVertical: wp(3.5)}}>
        <BottomAction
          backBtnTitle="Back to Home"
          disabled={!privilegePacking.allow_print}
          backBtn={true}
          textAction={'Pilih Printer'}
          onPressBackBtn={() => navigation.popTo('PackingList')}
          onPress={() => {
            setModalPrinterSelect(true);
          }}
        />
      </View>
      <View>
        <ModalPrinterSelect
          modalVisible={modalPrinterSelect}
          onPressVisible={() => setModalPrinterSelect(false)}
          onPress={() => {
            setModalPrinterSelect(false);
            setModalProsesPrint(true);
            printAllLabel();
            // console.log('printqrcode', labelPrint);
          }}
        />
      </View>
      <View>
        <ModalKonfirmasiSukses
          title={'Proses Print'}
          visible={modalProsesPrint}
          onPressVisible={() => setModalProsesPrint(false)}
          actionBtnTitle={'Selanjutnya'}
          actionBtnTitle2={'Kembali'}
          onPressConfirm={() => navigation.popTo('PackingList')}
          onPressBackBtn={() => setModalProsesPrint(false)}
          message={
            'Proses Print QR Code Sedang Berjalan Harap Menunggu Sampai Selesai...'
          }
          message2={
            'Jika Proses Print Tidak Berjalan Maka Harap Print Satu Per Satu'
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
