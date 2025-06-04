import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import React, {useContext, useEffect, useRef, useState} from 'react';
import Globalstyle from '../../style/globalstyle';
import Gap from '../Gap';
import QRCode from 'react-native-qrcode-svg';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Barcode from 'react-native-barcode-svg';
import Icon from 'react-native-vector-icons/Feather';
import ViewShot from 'react-native-view-shot';
import RNFS from 'react-native-fs';
import {CameraRoll} from '@react-native-camera-roll/camera-roll';
import ImageResizer from 'react-native-image-resizer';
import {GlobalContext} from '../../context/GlobalContext';
import Toast from 'react-native-toast-message';
import BaseApi, {QrUri} from '../../API/BaseApi';
import axios from 'axios';
import EncryptedStorage from 'react-native-encrypted-storage';

export default function LabelPreview({
  processPackingData,
  packingSummaryData,
  pickingSummaryData,
  saveImage,
  dataImagePrint,
  completedData,
  newPackListDocNo = '---------------',
}) {
  // const {CompanyName, CompAddress1, CompAddress2, CompAddress3} =
  //   packingSummaryData[0];

  // console.log(newPackListDocNo);

  // console.log(
  //   'packingSummaryData',
  //   JSON.stringify(packingSummaryData, null, 2),
  // );

  // console.log(JSON.stringify(processPackingData, null, 2));

  const {userPrivilege} = useContext(GlobalContext);

  const privilegePacking = userPrivilege?.menus.find(
    menu => menu.menu_name === 'Packing',
  );

  // console.log('privilegePacking', privilegePacking.allow_download);

  const {TransactionName, CustomerName, CompanyName, WhAddress, SoDocNo} =
    pickingSummaryData[0];

  // const {TransactionName} = pickingSummaryData[0];

  // console.log('data', JSON.stringify(data, null, 2));
  const dataFlatlist = Object.values(processPackingData);

  // console.log('dataFlatlist', JSON.stringify(dataFlatlist, null, 2));

  const [Base64Image, setBase64Image] = useState('');
  const [base64String, setBase64String] = useState('');

  const sendDataImage = () => {
    if (typeof dataImagePrint === 'function') {
      dataImagePrint(Base64Image); // Kirim data ke parent
    }
  };

  useEffect(() => {
    setBase64Image(base64String); // Perbarui state
    sendDataImage(); // Kirim data ke parent;
  }, [Base64Image]);

  const viewRef = useRef([]);

  const {userProfile} = useContext(GlobalContext);
  // console.log(JSON.stringify(userProfile, null, 2));

  const captureAllViews = async () => {
    try {
      const base64Images = [];
      for (let i = 0; i < dataFlatlist.length; i++) {
        const ref = viewRef.current[i];
        if (ref) {
          const base64 = await ref.capture({
            format: 'png',
            quality: 1,
            result: 'base64',
          });
          base64Images.push(base64); // Tambahkan hasil Base64 ke array
        }
      }
      // Kirim semua gambar Base64 ke parent
      if (typeof dataImagePrint === 'function') {
        dataImagePrint(base64Images);
      }
    } catch (error) {
      console.error('Error capturing views:', error);
    }
  };

  const [imagecache, setimagecache] = useState(0);

  useEffect(() => {
    captureAllViews();
  }, [imagecache]);

  const saveImageAsJPG = async (base64, index, item) => {
    try {
      const tempFilePath = `${RNFS.DocumentDirectoryPath}/tempImage.png`;
      // await RNFS.writeFile(tempFilePath, base64, 'base64');
      await RNFS.copyFile(base64, tempFilePath);
      const fileName = `LabelPacking${index + 1}-${item.PackingListDocNo}`;
      await saveToGallery(tempFilePath, fileName);
      Toast.show({type: 'success', text1: 'Image saved to gallery.'});
    } catch (error) {
      console.error('Error converting or saving image:', error);
      Toast.show({type: 'error', text1: 'Failed to save image.'});
    }
  };

  const saveToGallery = async (filePath, fileName) => {
    try {
      const permissionGranted = await requestStoragePermission();
      if (!permissionGranted) {
        Alert.alert(
          'Permission Denied',
          'Storage permission is required to save images.',
        );
        return;
      }
      await CameraRoll.save(filePath, {type: 'photo', name: fileName});
    } catch (error) {
      console.error('Error saving to gallery:', error);
      Alert.alert('Error', 'Failed to save image to gallery.');
    }
  };

  const requestStoragePermission = async () => {
    if (Platform.OS === 'android' && Platform.Version >= 29) {
      return true;
    }
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      {
        title: 'Storage Permission',
        message: 'App needs access to storage to save images',
      },
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  };

  const responApiInsert = useContext(GlobalContext);
  const dataTimeStamp = responApiInsert?.responApiInsert?.Data;

  const handleSubmitTimeStampDownload = async index => {
    const dataSubmit = dataTimeStamp[index];
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      const response = await BaseApi.post(
        '/packing-list-histories/action',
        {
          Sequence: dataSubmit.Sequence,
          PackingListDocNo: dataSubmit.PackingListDocNo,
          SalesOrderNo: dataSubmit.SalesOrderNo,
          Action: 'downloaded',
        },
        {headers: {Authorization: `Bearer ${userToken.accessToken}`}},
      );
      // console.log(response.data);
    } catch (error) {
      console.error(error);
    }
  };
  // const responApiInsert = useContext(GlobalContext);
  // console.log(responApiInsert.packingListSummary[0].PackListDocNo);
  // const newPackListDocNo = responApiInsert.packingListSummary[0].PackListDocNo;
  // console.log(JSON.stringify(dataFlatlist, null, 2));
  const renderItem = ({item, index}) => {
    const options = {year: 'numeric', month: 'long', day: 'numeric'};
    const todaysDate = new Date().toLocaleDateString('id-ID', options);

    const aggregatedItems = Object.values(
      item.ItemPacked.reduce((acc, curr) => {
        const key = `${curr.ItemCode}-${curr.ItemName}`;
        if (!acc[key]) {
          acc[key] = {...curr, Qty: Number(curr.Qty)};
        } else {
          acc[key].Qty += Number(curr.Qty);
        }
        return acc;
      }, {}),
    );

    // Gunakan aggregatedItems untuk datalength dan TotalPacked
    const datalength = aggregatedItems.length;
    const TotalPacked = aggregatedItems.reduce(
      (total, curr) => total + Number(curr.Qty),
      0,
    );

    // console.log('TotalPacked', TotalPacked);
    return (
      <View
        style={{
          borderWidth: wp(0.25),
          borderRadius: wp(3),
          borderColor: Globalstyle.borderColor,
          marginBottom: wp(4),
        }}>
        <View
          style={{
            padding: wp(3),
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <View>
            <Text style={styles.textPacking}>Packing {index + 1}</Text>
            <View style={{marginTop: wp(3)}} />
            <Text style={styles.textDetails}>
              {TransactionName} - {CustomerName}
            </Text>
          </View>
          {privilegePacking?.allow_download && (
            <>
              {saveImage && (
                <TouchableOpacity
                  onPress={async () => {
                    handleSubmitTimeStampDownload(index);
                    setimagecache(imagecache + 1);
                    try {
                      const ref = viewRef.current[index];
                      if (ref) {
                        const base64 = await ref.capture({
                          format: 'png',
                          quality: 1,
                          result: 'base64',
                        });
                        await saveImageAsJPG(base64, index, item);
                      }
                    } catch (error) {
                      console.error('Error during capture and save:', error);
                      Alert.alert(
                        'Error',
                        'Failed to capture and save the image.',
                      );
                    }
                  }}>
                  <Icon name="download" size={wp(6)} color="black" />
                </TouchableOpacity>
              )}
            </>
          )}
        </View>
        <View
          style={{
            borderBottomWidth: wp(0.25),
            borderColor: Globalstyle.borderColor,
          }}
        />
        {/* <Image
          source={{uri: `data:image/png;base64,${Base64Image}`}}
          style={{width: wp(90), height: hp(50), resizeMode: 'contain'}}
        /> */}
        <ViewShot
          ref={ref => {
            if (ref) viewRef.current[index] = ref; // Simpan referensi jika ada
          }}
          style={{paddingHorizontal: wp(3.5), backgroundColor: 'white'}}
          options={{format: 'png', quality: 1}}>
          <View
            style={{
              marginVertical: wp(4),
              borderWidth: wp(0.25),
              borderRadius: wp(1),
              borderColor: Globalstyle.blackColor,
              backgroundColor: Globalstyle.whiteColor,
            }}>
            {/* header dan Logo container */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                borderBottomWidth: wp(0.25),
              }}>
              {/* Header Name and Address */}
              <View
                style={{
                  borderRightWidth: wp(0.25),
                  marginLeft: wp(3),
                  flex: 2,
                }}>
                <Text
                  style={{
                    marginRight: wp(2),
                    marginTop: wp(3),
                    fontSize: wp(3),
                    fontWeight: '700',
                    fontFamily: 'Roboto',
                    color: 'black',
                  }}>
                  {CompanyName}
                </Text>
                <Text
                  style={{
                    marginRight: wp(1),
                    marginTop: wp(1),
                    marginBottom: wp(3),
                    fontSize: wp(3),
                    fontWeight: '400',
                    fontFamily: 'Roboto',
                    color: 'black',
                  }}>
                  {item.AlamatPengirim}
                  {/* {CompAddress1} {CompAddress2} {CompAddress3} */}
                </Text>
              </View>

              {/* Logo Label Hino */}
              <View style={{flex: 1}}>
                <Image
                  source={require('../../assets/LogoLabelHino.png')}
                  style={{
                    marginLeft: wp(0.5),
                    width: wp(24),
                    height: wp(5),
                    resizeMode: 'contain',
                  }}
                />
              </View>
            </View>

            {/* alamat and Qrcode Container */}
            <View style={{marginTop: wp(2)}}>
              {/* alamat */}
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  borderBottomWidth: wp(0.25),
                }}>
                <View style={{flex: 2, marginLeft: wp(3)}}>
                  <Text
                    style={{
                      fontSize: wp(2.5),
                      fontWeight: '400',
                      color: 'black',
                      fontFamily: 'Roboto',
                    }}>
                    Kepada Yth.
                  </Text>
                  <Gap marginTop={wp(2)} />
                  <Text
                    style={{
                      fontSize: wp(3),
                      fontWeight: '700',
                      color: 'black',
                      fontFamily: 'Roboto',
                    }}>
                    {CustomerName}
                    {/* {CustomerName} */}
                  </Text>
                  <Gap marginTop={wp(2)} />
                  <Text
                    style={{
                      fontSize: wp(3),
                      fontWeight: '400',
                      color: 'black',
                      fontFamily: 'Roboto',
                    }}>
                    {item.AlamatPengiriman}
                    {/* {DlvrAddr} */}
                  </Text>
                </View>
                <View
                  style={{
                    flex: 1,
                    alignItems: 'center',
                  }}>
                  <Text
                    style={{
                      fontSize: wp(2.5),
                      fontWeight: '400',
                      color: 'black',
                      fontFamily: 'Roboto',
                    }}>
                    {newPackListDocNo[index]}
                    {/* {PackListDocNo} */}
                  </Text>
                  <View style={{marginVertical: wp(2)}}>
                    <QRCode
                      value={`${QrUri}/form-code-document/${encodeURIComponent(
                        newPackListDocNo[index],
                      )}/${userProfile[0]?.CompanyCode}/${
                        userProfile[0].CostCenter
                      }`}
                      size={wp(18)}
                      color="black"
                      backgroundColor="white"
                    />
                  </View>
                  <Text
                    style={{
                      fontSize: wp(2.5),
                      fontWeight: '400',
                      color: 'black',
                      fontFamily: 'Roboto',
                      marginBottom: wp(2),
                    }}>
                    {todaysDate}
                  </Text>
                </View>
              </View>
              <View
                style={{
                  marginTop: wp(2),
                  flexDirection: 'row',
                  marginBottom: wp(4.5),
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    height:
                      !item.Berat || item.Berat === '0.00' || item.Berat === ''
                        ? wp(7)
                        : wp(14),
                  }}>
                  <View
                    style={{
                      marginTop: wp(1.5),
                      marginLeft: wp(3),
                      justifyContent: 'space-between',
                    }}>
                    {!item.Berat ||
                    item.Berat === '0.00' ||
                    item.Berat === '' ? null : (
                      <Text style={styles.textDescHeader}>Berat</Text>
                    )}
                    <Text style={styles.textDescHeader}>Total Item</Text>
                    <Text style={styles.textDescHeader}>Total Qty</Text>
                  </View>
                  <View
                    style={{
                      marginTop: wp(1.5),
                      marginLeft: wp(2),
                      justifyContent: 'space-between',
                    }}>
                    {!item.Berat ||
                    item.Berat === '0.00' ||
                    item.Berat === '' ? null : (
                      <Text style={styles.textDescDetail}>:</Text>
                    )}
                    <Text style={styles.textDescDetail}>:</Text>
                    <Text style={styles.textDescDetail}>:</Text>
                  </View>
                  <View
                    style={{
                      marginTop: wp(1.5),
                      marginLeft: wp(2),
                      justifyContent: 'space-between',
                    }}>
                    {!item.Berat ||
                    item.Berat === '0.00' ||
                    item.Berat === '' ? null : (
                      <Text style={styles.textDescDetail}>{item.Berat} Kg</Text>
                    )}
                    <Text style={styles.textDescDetail}>{datalength} Item</Text>
                    <Text style={styles.textDescDetail}>{TotalPacked} pcs</Text>
                  </View>
                </View>
                <View style={{marginHorizontal: wp(10)}}>
                  <Barcode
                    maxWidth={wp(43.5)}
                    height={wp(10.5)}
                    value={SoDocNo ? SoDocNo : 'Loading...'}
                    format="CODE128"
                  />
                  <Text
                    style={{
                      textAlign: 'center',
                      marginTop: wp(2),
                      fontSize: wp(3),
                      fontWeight: '400',
                      fontFamily: 'Roboto',
                      color: Globalstyle.blackColor,
                    }}>
                    {SoDocNo}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </ViewShot>
      </View>
    );
  };
  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={dataFlatlist}
      renderItem={renderItem}
      // refreshing={false}
      // onRefresh={() => captureAllViews()}
    />
  );
}

const styles = StyleSheet.create({
  textDescDetail: {
    fontSize: wp(2.5),
    fontWeight: '400',
    fontFamily: 'Roboto',
    color: Globalstyle.blackColor,
  },
  textDescHeader: {
    fontSize: wp(2.5),
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: Globalstyle.blackColor,
  },
  textPacking: {
    fontSize: wp(3.5),
    fontWeight: '700',
    color: Globalstyle.blackColor,
    fontFamily: 'Roboto',
  },
  textDetails: {
    fontSize: wp(3),
    fontWeight: '400',
    color: Globalstyle.blackColor,
    fontFamily: 'Roboto',
  },
});
