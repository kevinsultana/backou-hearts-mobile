// import {
//   Button,
//   Text,
//   View,
//   Alert,
//   TextInput,
//   ScrollView,
//   ActivityIndicator,
//   SafeAreaView,
// } from 'react-native';
// import React, {useCallback, useRef, useState} from 'react';
// import HeaderBar from '../components/HeaderBar/HeaderBar';
// import QRCode from 'react-native-qrcode-svg';
// import {BluetoothEscposPrinter} from 'react-native-bluetooth-escpos-printer';
// import ViewShot from 'react-native-view-shot';
// import RNFS from 'react-native-fs';
// import Barcode from 'react-native-barcode-svg';
// import Gap from '../components/Gap';
// import ModalPrinterSelect from '../components/ModalPrinterSelect/ModalPrinterSelect';
// import ImageResizer from 'react-native-image-resizer';

// export default function PrintLabelStock({navigation}) {
//   const viewRefQR = useRef();
//   const viewRefBarCode = useRef();
//   const [imagePath, setImagePath] = useState(null);

//   const [allowPrint, setAllowPrint] = useState(false);

//   const handleConnectionStatus = status => {
//     setAllowPrint(status);
//   };

//   const captureAndSaveQR = useCallback(async () => {
//     try {
//       const uri = await viewRefQR.current.capture();
//       const filePath = `${RNFS.DocumentDirectoryPath}/LabelQRImage.png`;
//       const rotatedImage = await ImageResizer.createResizedImage(
//         uri,
//         800,
//         1000,
//         'PNG',
//         100,
//         90,
//       );
//       await RNFS.moveFile(rotatedImage.uri, filePath);
//       setImagePath(filePath); // Simpan path ke state
//       return filePath; // Kembalikan path untuk digunakan langsung
//     } catch (error) {
//       console.error('Error capturing view as image:', error);
//       Alert.alert('Error', 'Gagal menyimpan gambar.');
//       return null;
//     }
//   }, []);

//   const captureAndSaveBarCode = useCallback(async () => {
//     try {
//       const uri = await viewRefBarCode.current.capture();
//       const filePath = `${RNFS.DocumentDirectoryPath}/LabelBarcodeImage.png`;
//       const rotatedImage = await ImageResizer.createResizedImage(
//         uri,
//         800,
//         1000,
//         'PNG',
//         100,
//         90,
//       );
//       await RNFS.moveFile(rotatedImage.uri, filePath);
//       setImagePath(filePath); // Simpan path ke state
//       return filePath; // Kembalikan path untuk digunakan langsung
//     } catch (error) {
//       console.error('Error capturing view as image:', error);
//       Alert.alert('Error', 'Gagal menyimpan gambar.');
//       return null;
//     }
//   }, []);

//   const PrintLabelQR = async () => {
//     const savedImagePath = await captureAndSaveQR(); // Tunggu sampai selesai

//     if (!savedImagePath) {
//       Alert.alert('Error', 'Tidak ada gambar yang tersimpan.');
//       return;
//     }
//     try {
//       const base64Image = await RNFS.readFile(savedImagePath, 'base64');
//       await BluetoothEscposPrinter.setWidth(800);
//       await BluetoothEscposPrinter.printPic(base64Image, {
//         width: 220,
//         left: 170,
//       });
//       await BluetoothEscposPrinter.printText('\n\r', {});
//       Alert.alert('Sukses', 'QR Code berhasil dicetak.');
//     } catch (error) {
//       console.error('Error printing label:', error);
//       Alert.alert('Error', 'Gagal mencetak QR Code.');
//     }
//   };
//   const PrintLabelBarCode = async () => {
//     const savedImagePath = await captureAndSaveBarCode(); // Tunggu sampai selesai

//     if (!savedImagePath) {
//       Alert.alert('Error', 'Tidak ada gambar yang tersimpan.');
//       return;
//     }

//     try {
//       const base64Image = await RNFS.readFile(savedImagePath, 'base64');
//       await BluetoothEscposPrinter.setWidth(800);
//       await BluetoothEscposPrinter.printPic(base64Image, {
//         width: 220,
//         left: 170,
//       });
//       await BluetoothEscposPrinter.printText('\n\r', {});
//       Alert.alert('Sukses', 'Barcode berhasil dicetak.');
//     } catch (error) {
//       console.error('Error printing label:', error);
//       Alert.alert('Error', 'Gagal mencetak QR Code.');
//     }
//   };

//   const [namaQRCode, setNamaQRCode] = useState('');
//   const [generatedQRCode, setGeneratedQRCode] = useState('---');

//   const handleGenerateQRCode = () => {
//     setGeneratedQRCode(namaQRCode);
//     setNamaQRCode('');
//   };

//   const [namaBarCode, setNamaBarCode] = useState('');
//   const [kodeBarCode, setKodeBarCode] = useState('');
//   const [generatedBarCode, setGeneratedBarCode] = useState('---');
//   const [generatedNameBarCode, setGeneratedNameBarCode] = useState('');

//   const handleGenerateBarCode = () => {
//     setGeneratedBarCode(kodeBarCode);
//     setGeneratedNameBarCode(namaBarCode);
//     setNamaBarCode('');
//     setKodeBarCode('');
//   };

//   const [modalPrinterSelect, setModalPrinterSelect] = useState(false);

//   return (
//     <ScrollView>
//       <SafeAreaView>
//         <View style={{flex: 1}}>
//           <HeaderBar onPress={() => navigation.goBack()} />
//           <Text
//             style={{
//               textAlign: 'center',
//               fontWeight: '900',
//               color: 'red',
//               fontSize: 20,
//               backgroundColor: 'black',
//               paddingVertical: 5,
//             }}>
//             ESC PRINTER ONLY
//           </Text>
//           <Gap height={5} />
//           <TextInput
//             placeholder="Nama Barang QR COde"
//             value={namaQRCode}
//             onChangeText={text => setNamaQRCode(text)}
//             style={{borderWidth: 3}}
//           />
//           <Gap height={5} />
//           <Button
//             title="Generate QR Code"
//             onPress={handleGenerateQRCode}
//             disabled={!namaQRCode}
//           />
//           <Gap height={5} />

//           <ViewShot style={{backgroundColor: 'white'}} ref={viewRefQR}>
//             <View
//               style={{
//                 backgroundColor: 'white',
//                 alignItems: 'center',
//                 flexDirection: 'row',
//                 borderWidth: 3,
//                 borderColor: 'black',
//                 padding: 10,
//               }}>
//               <QRCode value={generatedQRCode} size={100} />
//               <Text
//                 style={{
//                   marginLeft: 20,
//                   fontSize: 32,
//                   color: 'black',
//                   fontFamily: 'Roboto',
//                   fontWeight: 'bold',
//                 }}>
//                 {generatedQRCode}
//               </Text>
//             </View>
//           </ViewShot>
//           <View style={{height: 10}} />
//           <Button
//             title="Print QR Code"
//             onPress={PrintLabelQR}
//             disabled={!allowPrint}
//           />
//           <Gap height={10} />
//           <TextInput
//             placeholder="Kode Barang barcode"
//             value={kodeBarCode}
//             onChangeText={text => setKodeBarCode(text)}
//             style={{borderWidth: 3}}
//           />
//           <TextInput
//             placeholder="Nama Barang barcode"
//             value={namaBarCode}
//             onChangeText={text => setNamaBarCode(text)}
//             style={{borderWidth: 3}}
//           />
//           <Gap height={5} />
//           <Button
//             title="Generate Barcode"
//             onPress={handleGenerateBarCode}
//             disabled={!namaBarCode || !kodeBarCode}
//           />
//           <Gap height={5} />
//           <ViewShot ref={viewRefBarCode}>
//             <View
//               style={{
//                 alignItems: 'center',
//                 borderWidth: 3,
//                 borderColor: 'black',
//                 padding: 10,
//                 justifyContent: 'center',
//                 backgroundColor: 'white',
//               }}>
//               <Text
//                 style={{
//                   fontSize: 32,
//                   color: 'black',
//                   fontFamily: 'Roboto',
//                   fontWeight: 'bold',
//                 }}>
//                 {generatedBarCode}
//               </Text>
//               <Text
//                 style={{
//                   fontSize: 22,
//                   color: 'black',
//                   fontFamily: 'Roboto',
//                   fontWeight: 'medium',
//                 }}>
//                 {generatedNameBarCode}
//               </Text>
//               <Barcode value={generatedBarCode} height={50} maxWidth={280} />
//             </View>
//           </ViewShot>
//           <Gap height={5} />
//           <Button
//             title="Print BarCode"
//             onPress={PrintLabelBarCode}
//             disabled={!allowPrint}
//           />
//           <Button
//             title="Connect To Printer"
//             onPress={() => setModalPrinterSelect(true)}
//           />
//           <ModalPrinterSelect
//             modalVisible={modalPrinterSelect}
//             onPressVisible={() => setModalPrinterSelect(false)}
//             onPress={() => {
//               setModalPrinterSelect(false);
//             }}
//             connectionStatus={handleConnectionStatus}
//           />
//         </View>
//       </SafeAreaView>
//     </ScrollView>
//   );
// }

import {Image, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Gap from '../components/Gap';
import HeaderBar from '../components/HeaderBar/HeaderBar';

export default function PrintLabelStock({navigation}) {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
      <HeaderBar
        onPress={() => {
          navigation.goBack();
        }}
        title="Stock Counting"
      />
      <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
        <Image
          source={require('../assets/underDevelopment.png')}
          style={{width: wp(27), height: wp(27), resizeMode: 'cover'}}
        />
        <Gap height={wp(4)} />
        <Text style={styles.text14700}>Under Development</Text>
        <Gap height={wp(2)} />
        <Text style={styles.text12400}>
          We'll be here soon with exceptional service
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  text14700: {
    fontSize: wp(4),
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: 'black',
  },
  text12400: {
    fontSize: wp(3),
    fontWeight: '400',
    fontFamily: 'Roboto',
    color: 'black',
  },
});
