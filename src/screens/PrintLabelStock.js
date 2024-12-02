import {Button, StyleSheet, Text, View, Alert} from 'react-native';
import React, {useCallback, useRef, useState} from 'react';
import HeaderBar from '../components/HeaderBar/HeaderBar';
import QRCode from 'react-native-qrcode-svg';
import {BluetoothEscposPrinter} from 'react-native-bluetooth-escpos-printer';
import ViewShot from 'react-native-view-shot';
import RNFS from 'react-native-fs';
import Barcode from 'react-native-barcode-svg';

export default function PrintLabelStock({navigation}) {
  const viewRef = useRef();
  const [imagePath, setImagePath] = useState(null);

  const captureAndSave = useCallback(() => {
    viewRef.current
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

  const PrintLabel = async () => {
    if (!imagePath) {
      Alert.alert('Error', 'Tidak ada gambar yang tersimpan.');
      return;
    }
    try {
      const base64Image = await RNFS.readFile(imagePath, 'base64');

      await BluetoothEscposPrinter.setWidth(800);

      await BluetoothEscposPrinter.printPic(base64Image, {
        width: 550,
        left: 5,
      });
    } catch (error) {
      console.error('Error printing label:', error);
    }
  };

  const printQRCode = async () => {
    try {
      await BluetoothEscposPrinter.printQRCode(
        'A01-1-AA1',
        200,
        BluetoothEscposPrinter.ERROR_CORRECTION.L,
      );
      await BluetoothEscposPrinter.printerAlign(
        BluetoothEscposPrinter.ALIGN.CENTER,
      );
      await BluetoothEscposPrinter.printText('A01-1-AA1\n\r', {});
      await BluetoothEscposPrinter.printQRCode(
        'SPPC/H/08/24/05975',
        200,
        BluetoothEscposPrinter.ERROR_CORRECTION.L,
      );
      await BluetoothEscposPrinter.printText('6 Agustus 2024\n\r', {});
      await BluetoothEscposPrinter.printText('\n\r', {});
    } catch (error) {
      console.error('Error printing QR code:', error);
    }
  };

  return (
    <View style={{flex: 1}}>
      <HeaderBar onPress={() => navigation.goBack()} />
      <ViewShot ref={viewRef}>
        <View
          ref={viewRef}
          style={{
            padding: 20,
            borderWidth: 2,
            backgroundColor: 'white',
            borderColor: 'black',
          }}>
          <View
            style={{
              alignItems: 'center',
              flexDirection: 'row',
              borderWidth: 2,
              borderColor: 'black',
              padding: 10,
            }}>
            <QRCode value="A01-1-AA1" size={100} />
            <Text
              style={{
                marginLeft: 20,
                fontSize: 32,
                color: 'black',
                fontFamily: 'Roboto',
                fontWeight: 'bold',
              }}>
              A01-1-AA1
            </Text>
          </View>
          <View style={{height: 10}} />
          <View
            style={{
              alignItems: 'center',
              borderWidth: 2,
              borderColor: 'black',
              padding: 10,
              justifyContent: 'center',
            }}>
            <Text
              style={{
                marginLeft: 20,
                fontSize: 32,
                color: 'black',
                fontFamily: 'Roboto',
                fontWeight: 'bold',
              }}>
              S4745-01310
            </Text>
            <Text
              style={{
                marginLeft: 20,
                fontSize: 22,
                color: 'black',
                fontFamily: 'Roboto',
                fontWeight: 'medium',
              }}>
              SPRING ASSY BRAKE 07
            </Text>
            <Barcode value="S4745-01310" height={50} maxWidth={280} />
          </View>
        </View>
      </ViewShot>
      <Button title="Print as image" onPress={PrintLabel} />
      <Button title="Print as qrCode" onPress={printQRCode} />
      <Button title="Capture View" onPress={captureAndSave} />
      <Button title="Connect To Printer" onPress={captureAndSave} />
      {/* <Modal
        animationType="slide"
        transparent={false}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(false);
        }}
      /> */}
      {/* <Button
        title="Connect To Printer"
        onPress={() => setModalVisible(true)}
      /> */}
    </View>
  );
}

const styles = StyleSheet.create({});
