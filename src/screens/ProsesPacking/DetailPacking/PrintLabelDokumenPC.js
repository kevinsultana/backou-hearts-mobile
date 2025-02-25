import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import HeaderBar from '../../../components/HeaderBar/HeaderBar';
import LabelPreview from '../../../components/LabelPreview/LabelPreview';
import Globalstyle from '../../../style/globalstyle';
import BottomAction from '../../../components/BottomAction/BottomAction';
import ModalPrinterSelect from '../../../components/ModalPrinterSelect/ModalPrinterSelect';
import ModalKonfirmasiSukses from '../../../components/ModalKonfirmasiSukses/ModalKonfirmasiSukses';
import RNFS from 'react-native-fs';
import {BluetoothTscPrinter} from 'react-native-bluetooth-escpos-printer';
import LabelPreviewPC from '../../../components/LabelPreviewPC/LabelPreviewPC';
import {GlobalContext} from '../../../context/GlobalContext';
import BaseApi from '../../../API/BaseApi';
import EncryptedStorage from 'react-native-encrypted-storage';

export default function PrintLabelDokumenPC({navigation, route}) {
  const {data, dataItems} = route.params;
  // console.log('data  ', JSON.stringify(data, null, 2));
  // console.log('dataItems', JSON.stringify(dataItems[0].PickListDocNo, null, 2));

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
    setLabelPrint(data); // Simpan data dari child
    // console.log('Base64 Image:', data); // Lihat data Base64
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

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: Globalstyle.whiteColor}}>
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

      <ModalPrinterSelect
        modalVisible={modalPrinterSelect}
        onPressVisible={() => setModalPrinterSelect(false)}
        onPress={() => {
          printAllLabel();
          setModalPrinterSelect(false);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
