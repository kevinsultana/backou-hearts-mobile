import {
  BackHandler,
  Button,
  Modal,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useContext, useState} from 'react';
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
import {useFocusEffect} from '@react-navigation/native';
import EncryptedStorage from 'react-native-encrypted-storage';
import BaseApi from '../../API/BaseApi';

export default function PrintPackagingLabel({navigation, route}) {
  const {
    processPackingData,
    dataItems,
    pickingSummaryData,
    dataPacking,
    packingSummaryData,
    completedData,
  } = route.params || {};

  const [modalPrinterSelect, setModalPrinterSelect] = useState(false);
  const [modalProsesPrint, setModalProsesPrint] = useState(false);

  const [labelPrint, setLabelPrint] = useState('');
  const [exitModalVisible, setExitModalVisible] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        setExitModalVisible(true);
        return true;
      };

      BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () =>
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    }, []),
  );

  const handleDataImagePrint = data => {
    setLabelPrint(data); // Simpan data dari child
  };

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

  const handleTimeStampPrint = async () => {
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      const responses = await Promise.all(
        dataTimeStamp.map(async item => {
          const response = await BaseApi.post(
            '/packing-list-histories/action',
            {
              Sequence: item.Sequence,
              PackingListDocNo: item.PackingListDocNo,
              SalesOrderNo: item.SalesOrderNo,
              Action: 'printed',
            },
            {
              headers: {Authorization: `bearer ${userToken.accessToken}`},
            },
          );
          return response;
        }),
      );
      const combinedResults = responses.flat().map(item => item.data);
      console.log(combinedResults);
    } catch (error) {
      console.log(error);
    }
  };

  // console.log('packingSummaryData', packingSummaryData);
  const responApiInsert = useContext(GlobalContext);

  const dataTimeStamp = responApiInsert.responApiInsert.Data;
  // console.log(JSON.stringify(dataTimeStamp, null, 2));
  const newPackListDocNo = responApiInsert.responApiInsert.Data?.map(item => {
    return item.PackingListDocNo;
  });

  const {userPrivilege} = useContext(GlobalContext);

  const privilegePacking = userPrivilege?.menus.find(
    menu => menu.menu_name === 'Packing',
  );

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: Globalstyle.whiteColor}}>
      <HeaderBar onPress={() => setExitModalVisible(true)} />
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
          onPressBackBtn={() => setExitModalVisible(true)}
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
            handleTimeStampPrint();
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
            'Jika Proses Print Tidak Berjalan Maka Harap klik kembali... cek koneksi printer dan coba print ulang'
          }
        />
      </View>
      <Modal visible={exitModalVisible} transparent={true} animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View
              style={{
                marginBottom: wp(3),
              }}>
              <Text style={styles.modalTextHeader}>Konfirmasi</Text>
            </View>
            <Text style={styles.modalText}>
              Apakah Anda yakin kembali ke halaman utama tanpa mencetak label?
              Anda masih bisa mencetak label dengan klik{' '}
              <Text style={{fontWeight: 'bold'}}>"Lihat"</Text> lalu{' '}
              <Text style={{fontWeight: 'bold'}}>"QR Code"</Text>
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => {
                  setExitModalVisible(false);
                  navigation.popTo('PackingList');
                }}>
                <Text
                  style={[
                    styles.buttonText,
                    {color: Globalstyle.blackColor, fontWeight: '400'},
                  ]}>
                  Kembali
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmButton}
                onPress={() => setExitModalVisible(false)}>
                <Text style={styles.buttonText}>Tetap Di halaman</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: wp(80),
    padding: wp(5),
    backgroundColor: 'white',
    borderRadius: wp(2.5),
  },
  modalTextHeader: {
    fontSize: wp(4),
    marginBottom: wp(3),
    textAlign: 'center',
    fontWeight: 'bold',
    color: Globalstyle.blackColor,
  },
  modalText: {
    fontSize: wp(4),
    marginBottom: wp(8),
    textAlign: 'center',
    color: Globalstyle.blackColor,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  cancelButton: {
    flex: 1,
    padding: wp(3),
    alignItems: 'center',
    borderColor: Globalstyle.lightGreyColor,
    borderWidth: wp(0.25),
    borderRadius: wp(3),
    marginRight: wp(1.5),
  },
  confirmButton: {
    flex: 1,
    padding: wp(3),
    alignItems: 'center',
    backgroundColor: Globalstyle.redColor,
    borderRadius: wp(3),
    marginLeft: wp(1.5),
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: wp(3),
    fontWeight: '600',
  },
});
