import {Alert, Image, SafeAreaView, View} from 'react-native';
import React, {useCallback, useContext, useRef, useState} from 'react';
import HeaderBar from '../../../components/HeaderBar/HeaderBar';
import Globalstyle from '../../../style/globalstyle';
import BottomActionPrint from '../../../components/ItemLocation/LocationMaintenance/BottomActionPrint';
import PreviewPrintLabel from '../../../components/ItemLocation/LocationMaintenance/PreviewPrintLabel';
import ViewShot from 'react-native-view-shot'; // Import ViewShot
import {captureRef} from 'react-native-view-shot';
import ModalPrinterSelect from '../../../components/ModalPrinterSelect/ModalPrinterSelect';
import RNFS from 'react-native-fs';
import {BluetoothEscposPrinter} from 'react-native-bluetooth-escpos-printer';
import Toast from 'react-native-toast-message';
import EncryptedStorage from 'react-native-encrypted-storage';
import BaseApi from '../../../API/BaseApi';
import {isAxiosError} from 'axios';
import {GlobalContext} from '../../../context/GlobalContext';

export default function PreviewPrinter({navigation, route}) {
  const {selectedOption, selectedData} = route.params;
  const lokasiRefs = useRef([]);
  const itemRefs = useRef([]);
  const saveRefs = useRef([]);
  const [modalPrinter, setModalPrinter] = useState(false);
  // console.log(JSON.stringify(selectedData, null, 2));

  const captureAndSave = useCallback(() => {
    saveRefs.current
      .capture()
      .then(uri => {
        const filePath = `${RNFS.DocumentDirectoryPath}/LabelImage.png`;
        RNFS.moveFile(uri, filePath);
        setImagePath(filePath);
        Alert.alert('Sukses', 'Gambar berhasil disimpan.');
      })
      .catch(error => {
        console.error('Error capturing view as image:', error);
        Alert.alert('Error', 'Gagal menyimpan gambar.');
      });
  });

  // const dateNow = new Date();

  // const datePart = dateNow
  //   .toLocaleDateString('id-ID', {
  //     day: '2-digit',
  //     month: 'short',
  //     year: 'numeric',
  //   })
  //   .replace(/\./g, '')
  //   .toLowerCase();

  // const timePart = dateNow.toLocaleTimeString('id-ID', {
  //   hour: '2-digit',
  //   minute: '2-digit',
  //   second: '2-digit',
  // });

  // const formattedDate = `${datePart}, ${timePart}`;
  // console.log(formattedDate);

  const captureAndPrint = async () => {
    try {
      for (let i = 0; i < selectedData.length; i++) {
        const lokasiUri = lokasiRefs.current[i]
          ? await captureRef(lokasiRefs.current[i], {format: 'png', quality: 1})
          : null;

        const itemUri = itemRefs.current[i]
          ? await captureRef(itemRefs.current[i], {format: 'png', quality: 1})
          : null;

        if (selectedOption === 'Semua Label') {
          if (lokasiUri) await printImage(lokasiUri, false);
          if (itemUri) await printImage(itemUri, false);
        } else if (selectedOption === 'Label Lokasi' && lokasiUri) {
          await printImage(lokasiUri, false);
        } else if (selectedOption === 'Label Item' && itemUri) {
          await printImage(itemUri, false);
        }
      }

      Toast.show({type: 'success', text1: 'Semua label berhasil dicetak.'});
    } catch (error) {
      console.error('Error capturing image:', error);
      Toast.show({
        type: 'error',
        text1: 'Gagal Mencetak Label, silahkn coba lagi',
      });
    }
  };

  const printImage = async (imageUri, showAlert = true) => {
    if (!imageUri) return;

    try {
      const base64Image = await RNFS.readFile(imageUri, 'base64');
      // await BluetoothEscposPrinter.printerAlign(
      //   BluetoothEscposPrinter.ALIGN.LEFT,
      // );
      await BluetoothEscposPrinter.setWidth(800);
      await BluetoothEscposPrinter.printPic(base64Image, {width: 575});
      // await BluetoothEscposPrinter.printerAlign(
      //   BluetoothEscposPrinter.ALIGN.RIGHT,
      // );
      // await BluetoothEscposPrinter.printText(`${formattedDate}`, {});
      // await BluetoothEscposPrinter.printText('\n\r', {}); // skip gap antar gambar

      // Alert hanya muncul jika diminta
      if (showAlert) {
        Toast.show({type: 'success', text1: 'Label berhasil dicetak.'});
      }
    } catch (error) {
      console.error('Error printing label:', error);
      if (showAlert) {
        Toast.show({
          type: 'error',
          text1: 'Gagal Mencetak Label, silahkn coba lagi',
        });
      }
    }
  };

  const dataAPIPrint = {
    wh_code: `${selectedData[0].WarehouseCode}`,
    location_code: `${selectedData[0].LocationCode}`,
    item_code: `${selectedData[0].ItemCode}`,
  };

  const postPrintStatus = async () => {
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);

      const response = await BaseApi.put('/print-item-location', dataAPIPrint, {
        headers: {
          Authorization: `Bearer ${userToken.accessToken}`,
        },
      });
      // console.log(response.data);
    } catch (error) {
      if (isAxiosError(error)) {
        console.log(error.response.data);
      }
    }
  };

  const postLabelDownload = async item => {
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);

      const response = await BaseApi.put(
        '/download-item-location',
        {
          wh_code: `${item.WarehouseCode}`,
          location_code: `${item.LocationCode}`,
          item_code: `${item.ItemCode}`,
        },
        {
          headers: {
            Authorization: `Bearer ${userToken.accessToken}`,
          },
        },
      );
      // console.log(response.data);
    } catch (error) {
      if (isAxiosError(error)) {
        console.log(error.response.data);
      }
    }
  };

  const {userPrivilege} = useContext(GlobalContext);

  const privilegeItemLocation = (userPrivilege?.menus || []).find(
    menu => menu.menu_name === 'Item Location',
  );

  return (
    <SafeAreaView style={Globalstyle.safeAreaViewBackground}>
      <HeaderBar onPress={() => navigation.goBack()} title="Preview Printer" />

      {/* label */}
      <View style={{marginHorizontal: 20, marginVertical: 20}}>
        <PreviewPrintLabel
          mainData={selectedData}
          option={selectedOption}
          lokasiRefs={lokasiRefs}
          itemRefs={itemRefs}
          onDownload={item => postLabelDownload(item)}
          // saveRefs={saveRefs}
        />
      </View>

      {/* bottom action */}
      {privilegeItemLocation?.allow_print === false ? null : (
        <View style={{position: 'absolute', bottom: 0, width: '100%'}}>
          <BottomActionPrint
            onPressAction={() => {
              setModalPrinter(true);
            }}
            printDisabled={selectedData.length > 0}
            actionTitle="Print"
            backTitle="Kembali"
            onPressBack={() => navigation.goBack()}
          />

          {/* Modal Printer */}
          <ModalPrinterSelect
            modalVisible={modalPrinter}
            onPressVisible={() => setModalPrinter(false)}
            onPress={() => {
              setModalPrinter(false);
              captureAndPrint();
              postPrintStatus();
            }}
          />
        </View>
      )}
    </SafeAreaView>
  );
}
