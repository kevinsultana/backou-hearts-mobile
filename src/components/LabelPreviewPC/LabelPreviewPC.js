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
import React, {useEffect, useRef, useState} from 'react';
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
import SkeletonLoaderTransactionName from '../SkeletonLoader/SkeletonLoaderTransactionName';

export default function LabelPreviewPC({
  data,
  saveImage = false,
  dataItems,
  dataImagePrint,
  dataTransaction,
  loading,
}) {
  const flatlistData = [data];
  // console.log(JSON.stringify(dataTransaction, null, 2));
  const itemCount = dataItems.length;
  const totalQty = dataItems.reduce(
    (total, item) => total + parseFloat(item.QtyPack),
    0,
  );
  // console.log(totalQty);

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

  const captureAllViews = async () => {
    try {
      const base64Images = [];
      for (let i = 0; i < flatlistData.length; i++) {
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

  useEffect(() => {
    captureAllViews();
  }, []);
  // console.log('dataItems', JSON.stringify(data, null, 2));
  const renderItem = ({item, index}) => {
    const tanggal = new Date(item.PackListDate);
    const options = {year: 'numeric', month: 'long', day: 'numeric'};
    const formattedDate = tanggal.toLocaleDateString('id-ID', options);

    // const packlistdocno = SHA256(item.PackListDocNo).toString();
    // console.log('packlistdocno', packlistdocno);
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
            {loading ? (
              <SkeletonLoaderTransactionName />
            ) : (
              <Text style={styles.textDetails}>
                {dataTransaction[0]?.TransactionName} -{' '}
                {dataTransaction[0]?.CustomerName}
              </Text>
            )}
          </View>
          {saveImage && (
            <TouchableOpacity
              onPress={async () => {
                const ref = viewRef.current[index];
                if (ref) {
                  const base64 = await ref.capture({
                    format: 'png',
                    quality: 0.8,
                    result: 'base64',
                    // width: wp(100),
                    // height: hp(100),
                  });
                  console.log('base64 asd', base64);
                  // setimagecache(base64);
                  await saveImageAsJPG(base64, index, item); // Simpan gambar ke galeri
                }
              }}>
              <Icon name="download" size={wp(6)} color="black" />
            </TouchableOpacity>
          )}
        </View>
        <View
          style={{
            borderBottomWidth: wp(0.25),
            borderColor: Globalstyle.borderColor,
          }}
        />
        <ViewShot
          ref={ref => {
            if (ref) viewRef.current[index] = ref;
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
                  {item.CompanyName}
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
                  {/* {WhAddress} */}
                  {/* {item.CompAddress1} {item.CompAddress2} {item.CompAddress3} */}
                  {item.DlvrAddr}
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
                    {item.CustomerName}
                  </Text>
                  <Gap marginTop={wp(2)} />
                  <Text
                    style={{
                      fontSize: wp(3),
                      fontWeight: '400',
                      color: 'black',
                      fontFamily: 'Roboto',
                    }}>
                    {item.DeliverySenderAddress}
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
                    {item.PackListDocNo}
                  </Text>
                  <View style={{marginVertical: wp(2)}}>
                    <QRCode
                      value={`https://grading.unotek.co.id/form-code-document/${encodeURIComponent(
                        item.PackListDocNo,
                      )}/${item.CompanyCode}/${item.DealerRepCode}`}
                      // value={`https://hearts-packing-fe.unotek.co.id/form-code-document/${encodeURIComponent(
                      //   item.PackListDocNo,
                      // )}/${item.CompanyCode}/${item.DealerRepCode}`}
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
                    {formattedDate}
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
                      item.DeliveryWeight === '0.00' ||
                      item.DeliveryWeight === '0'
                        ? wp(7)
                        : wp(14),
                    width: wp(35),
                  }}>
                  <View
                    style={{
                      marginTop: wp(1.5),
                      marginLeft: wp(3),
                      justifyContent: 'space-between',
                    }}>
                    {item.DeliveryWeight === '0.00' ||
                    item.DeliveryWeight === '0' ? null : (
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
                    {item.DeliveryWeight === '0.00' ||
                    item.DeliveryWeight === '0' ? null : (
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
                    {item.DeliveryWeight === '0.00' ||
                    item.DeliveryWeight === '0' ? null : (
                      <Text style={styles.textDescDetail}>
                        {item.DeliveryWeight} Kg
                      </Text>
                    )}
                    <Text style={styles.textDescDetail}>{itemCount} Item</Text>
                    <Text style={styles.textDescDetail}>{totalQty} pcs</Text>
                  </View>
                </View>
                <View style={{marginLeft: wp(3)}}>
                  <Barcode
                    maxWidth={wp(43.5)}
                    height={wp(10.5)}
                    value={item.SoDocNo ? item.SoDocNo : 'Loading...'}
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
                    {item.SoDocNo}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </ViewShot>
      </View>
    );
  };
  return <FlatList data={flatlistData} renderItem={renderItem} />;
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
