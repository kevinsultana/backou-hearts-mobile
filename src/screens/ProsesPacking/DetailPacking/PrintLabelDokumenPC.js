import {SafeAreaView, StyleSheet, View} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import HeaderBar from '../../../components/HeaderBar/HeaderBar';
import Globalstyle from '../../../style/globalstyle';
import BottomAction from '../../../components/BottomAction/BottomAction';
import ModalPrinterSelect from '../../../components/ModalPrinterSelect/ModalPrinterSelect';
import RNFS from 'react-native-fs';
import {BluetoothTscPrinter} from 'react-native-bluetooth-escpos-printer';
import LabelPreviewPC from '../../../components/LabelPreviewPC/LabelPreviewPC';
import {GlobalContext} from '../../../context/GlobalContext';
import BaseApi from '../../../API/BaseApi';
import EncryptedStorage from 'react-native-encrypted-storage';
import ModalKonfirmasiSukses from '../../../components/ModalKonfirmasiSukses/ModalKonfirmasiSukses';

export default function PrintLabelDokumenPC({navigation, route}) {
  const {data, dataItems} = route.params;

  const [modalPrinterSelect, setModalPrinterSelect] = useState(false);
  const [labelPrint, setLabelPrint] = useState('');
  const [dataTransaction, setDataTransaction] = useState([{}]);
  const [loading, setLoading] = useState(false);

  const getTransactionName = async () => {
    setLoading(true);
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      const response = await BaseApi.get('/picking-list-register', {
        params: {
          picking_list_doc_no: dataItems[0].PickListDocNo,
          status: '',
        },
        headers: {
          Authorization: `Bearer ${userToken.accessToken}`,
        },
      });

      const fetchedData =
        response.data.picking_list_register.GetPickingListRegisterResult;
      setDataTransaction(fetchedData);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log('error', error);
    }
  };

  useEffect(() => {
    getTransactionName();
  }, []);

  const handleDataImagePrint = data => {
    setLabelPrint(data);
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

  const {userPrivilege} = useContext(GlobalContext);

  const privilegePacking = userPrivilege?.menus.find(
    menu => menu.menu_name === 'Packing',
  );
  const handleSubmitTimeStampPrint = async () => {
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      const response = await BaseApi.post(
        '/packing-list-histories/action',
        {
          Sequence: dataItems[0].SeqNo,
          PackingListDocNo: dataItems[0].PackListDocNo,
          SalesOrderNo: dataItems[0].SoDocNo,
          Action: 'printed',
        },
        {
          headers: {Authorization: `bearer ${userToken.accessToken}`},
        },
      );
      // console.log(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <SafeAreaView style={Globalstyle.safeAreaViewBackground}>
      <HeaderBar
        title={'Print Label Dokumen Packing'}
        onPress={() => navigation.goBack()}
      />
      <View style={{marginTop: wp(5), marginHorizontal: wp(4), flex: 1}}>
        <LabelPreviewPC
          dataImagePrint={handleDataImagePrint}
          data={data}
          dataItems={dataItems}
          dataTransaction={dataTransaction}
          loading={loading}
          saveImage
        />
      </View>
      {privilegePacking.allow_print === false ? null : (
        <View style={{marginRight: wp(4), marginBottom: wp(4)}}>
          <BottomAction
            textAction={'Print'}
            onPress={() => setModalPrinterSelect(true)}
          />
        </View>
      )}

      <ModalKonfirmasiSukses
        title={'Proses Print'}
        visible={false}
        //  onPressVisible={() => setModalProsesPrint(false)}
        actionBtnTitle={'Kembali Ke Home'}
        actionBtnTitle2={'Print Ulang'}
        onPressConfirm={() => navigation.popTo('PackingList')}
        //  onPressBackBtn={() => setModalProsesPrint(false)}
        message={
          'Proses Print QR Code Sedang Berjalan Harap Menunggu Sampai Selesai...'
        }
        message2={
          'Jika Proses Print Tidak Berjalan Maka Harap klik kembali... cek koneksi printer dan coba print ulang'
        }
      />

      <ModalPrinterSelect
        modalVisible={modalPrinterSelect}
        onPressVisible={() => setModalPrinterSelect(false)}
        onPress={() => {
          handleSubmitTimeStampPrint();
          printAllLabel();
          setModalPrinterSelect(false);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
