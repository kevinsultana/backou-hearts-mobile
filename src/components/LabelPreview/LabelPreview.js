import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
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

export default function LabelPreview({data, saveImage, dataImagePrint}) {
  // console.log('data', JSON.stringify(data, null, 2));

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
      for (let i = 0; i < data.length; i++) {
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

  const renderItem = ({item, index}) => {
    // const tanggal = new Date(item.TanggalPengiriman);
    // const options = {year: 'numeric', month: 'long', day: 'numeric'};
    // const formattedDate = tanggal.toLocaleDateString('id-ID', options);
    // console.log(formattedDate);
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
              {item.TransactionName} - {item.CustomerName}
            </Text>
          </View>
          {saveImage && (
            <TouchableOpacity>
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
            if (ref) viewRef.current[index] = ref; // Simpan referensi jika ada
          }}
          style={{paddingHorizontal: wp(3.5), backgroundColor: 'white'}}>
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
                  {item.CustomerName} "item.wharehouseName"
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
                  {item.CustomerCode} "item.wharehouseAddress" Lorem ipsum dolor
                  sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                </Text>
              </View>

              {/* Logo Label Hino */}
              <View style={{flex: 1}}>
                <Image
                  source={require('../../assets/LogoLabelHino.png')}
                  style={{
                    width: wp(22),
                    height: wp(4),
                    resizeMode: 'cover',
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
                    {item.CompanyName}
                  </Text>
                  <Gap marginTop={wp(2)} />
                  <Text
                    style={{
                      fontSize: wp(3),
                      fontWeight: '400',
                      color: 'black',
                      fontFamily: 'Roboto',
                    }}>
                    {item.CompanyCode} "item.CompanyAddress" lorem ipsum dolor
                    sit amet, consectetur
                  </Text>
                </View>
                <View style={{flex: 1, alignItems: 'center'}}>
                  <Text
                    style={{
                      fontSize: wp(2.5),
                      fontWeight: '400',
                      color: 'black',
                      fontFamily: 'Roboto',
                    }}>
                    {item.PackingListDocNo}
                  </Text>
                  <View style={{marginVertical: wp(1)}}>
                    <QRCode
                      value={item.PackingListDocNo}
                      size={wp(12.5)}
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
                    {item.TanggalPengiriman}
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
                    height: wp(14),
                  }}>
                  <View
                    style={{
                      marginTop: wp(1.5),
                      marginLeft: wp(3),
                      justifyContent: 'space-between',
                    }}>
                    <Text style={styles.textDescHeader}>Berat</Text>
                    <Text style={styles.textDescHeader}>Total Item</Text>
                    <Text style={styles.textDescHeader}>Total Qty</Text>
                  </View>
                  <View
                    style={{
                      marginTop: wp(1.5),
                      marginLeft: wp(2),
                      justifyContent: 'space-between',
                    }}>
                    <Text style={styles.textDescDetail}>:</Text>
                    <Text style={styles.textDescDetail}>:</Text>
                    <Text style={styles.textDescDetail}>:</Text>
                  </View>
                  <View
                    style={{
                      marginTop: wp(1.5),
                      marginLeft: wp(2),
                      justifyContent: 'space-between',
                    }}>
                    <Text style={styles.textDescDetail}>{item.Berat} Kg</Text>
                    <Text style={styles.textDescDetail}>"item.total"</Text>
                    <Text style={styles.textDescDetail}>'item.Qty'</Text>
                  </View>
                </View>
                <View style={{marginLeft: wp(6)}}>
                  <Barcode
                    maxWidth={wp(43.5)}
                    height={wp(10.5)}
                    value={
                      item.PackingListDocNo
                        ? item.PackingListDocNo
                        : 'Loading...'
                    }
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
                    {item.PackingListDocNo}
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
      data={data}
      renderItem={renderItem}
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
