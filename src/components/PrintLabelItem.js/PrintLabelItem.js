import {
  Alert,
  Button,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useRef, useState} from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Barcode from 'react-native-barcode-svg';
import QRCode from 'react-native-qrcode-svg';
import ViewShot from 'react-native-view-shot';
import RNFS from 'react-native-fs';
import {BluetoothTscPrinter} from 'react-native-bluetooth-escpos-printer';
import Globalstyle from '../../style/globalstyle';

export default function PrintLabelItem() {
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

      const option = {
        width: 100,
        height: 150,
        Gap: 2,
        direction: BluetoothTscPrinter.DIRECTION.FORWARD,
        reference: [0, 0],
        tear: BluetoothTscPrinter.TEAR.ON,
        sound: 1,
        image: [
          {
            x: 0,
            y: 10,
            mode: BluetoothTscPrinter.BITMAP_MODE.OR,
            width: 820,
            image: base64Image,
          },
        ],
      };
      await BluetoothTscPrinter.printLabel(option);
    } catch (error) {
      console.error('Error printing label:', error);
    }
  };
  return (
    <View style={{borderWidth: 1, borderRadius: 12}}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: 12,
          borderBottomWidth: 1,
        }}>
        <View>
          <Text
            style={{
              fontSize: 14,
              fontWeight: '700',
              fontFamily: 'Roboto',
              color: 'black',
            }}>
            Packing 1
          </Text>
          <Text
            style={{
              fontSize: 12,
              fontWeight: '400',
              fontFamily: 'Roboto',
              color: 'black',
              marginTop: 12,
            }}>
            end user - PT WUKISARI
          </Text>
        </View>
        <TouchableOpacity onPress={captureAndSave}>
          <Icon name="download" color="black" size={20} />
        </TouchableOpacity>
      </View>

      {/* Label Preview */}
      <ViewShot ref={viewRef} style={{flex: 1, backgroundColor: 'white'}}>
        <View
          ref={viewRef}
          style={{marginHorizontal: 14, backgroundColor: 'white'}}>
          <View
            style={{
              marginVertical: 16,
              // backgroundColor: 'white',
              borderWidth: 1,
              borderRadius: 4,
              borderColor: 'black',
            }}>
            {/* Header dan logo */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                borderBottomWidth: 1,
              }}>
              <View
                style={{
                  marginLeft: 12,
                  marginRight: 88,
                  borderRightWidth: 1,
                }}>
                <Text
                  style={{
                    marginRight: 8,
                    marginTop: 12,
                    fontSize: 12,
                    fontWeight: '700',
                    fontFamily: 'Roboto',
                    color: 'black',
                  }}>
                  PT. ARMINDO PERKASA
                </Text>
                <Text
                  style={{
                    marginRight: 8,
                    marginTop: 4,
                    marginBottom: 12,
                    fontSize: 11,
                    fontWeight: '400',
                    fontFamily: 'Roboto',
                    color: 'black',
                  }}>
                  Jalan Raya Daan Mogot No.8 KM 20 Kelurahan Batuceper,
                  Kecamatan Batuceper Kota Tanggerang, Banten 15122
                </Text>
              </View>
              <View style={{flex: 1, marginLeft: -90}}>
                <Image
                  source={require('../../assets/LogoLabelHino.png')}
                  style={{
                    width: 88,
                    height: 16,
                    resizeMode: 'cover',
                  }}
                />
              </View>
            </View>

            {/* Alamat dan QRcode */}
            <View style={{marginTop: 8, borderBottomWidth: 1}}>
              {/* Alamat */}
              <View
                style={{
                  paddingLeft: 12,
                  paddingTop: 6,
                  paddingBottom: 14,
                  flexDirection: 'row',
                }}>
                <View style={{width: 185}}>
                  <Text
                    style={{
                      fontSize: 10,
                      fontWeight: '400',
                      color: 'black',
                      fontFamily: 'Roboto',
                    }}>
                    Kepada Yth
                  </Text>
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: '700',
                      color: 'black',
                      fontFamily: 'Roboto',
                      marginTop: 8,
                    }}>
                    PT. SUMENEP
                  </Text>
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: '400',
                      color: 'black',
                      fontFamily: 'Roboto',
                      marginTop: 4,
                    }}>
                    Gedung Menara Palma 8 Unit 01-02A Jl. HR Rasuna Said Blok X2
                    Kav.6 Kel. Kuningan Timur Kec. Setiabudi
                  </Text>
                </View>

                {/* qrcode */}
                <View style={{marginLeft: 15, alignItems: 'center'}}>
                  <Text
                    style={{
                      fontSize: 10,
                      fontWeight: '400',
                      color: 'black',
                      fontFamily: 'Roboto',
                    }}>
                    SPPC/H/08/24/05975
                  </Text>
                  <View style={{marginVertical: 4}}>
                    <QRCode
                      value="SPPC/H/08/24/05975"
                      size={50}
                      color="black"
                      backgroundColor="white"
                    />
                  </View>
                  <Text
                    style={{
                      fontSize: 10,
                      fontWeight: '400',
                      color: 'black',
                      fontFamily: 'Roboto',
                    }}>
                    6 Agustus 2024
                  </Text>
                </View>
              </View>
            </View>
            {/* quantity dan barcode */}
            <View style={{marginTop: 8, flexDirection: 'row'}}>
              {/* quantity */}
              <View style={styles.viewQuantityContainer}>
                <View style={styles.viewQuantityProps}>
                  <Text style={styles.textQuantityMain}>Berat</Text>
                  <Text style={styles.textQuantity}>:</Text>
                  <Text style={styles.textQuantity1}>10 kg</Text>
                </View>
                <View style={styles.viewQuantityProps}>
                  <Text style={styles.textQuantityMain}>Total Item</Text>
                  <Text style={styles.textQuantity}>:</Text>
                  <Text style={styles.textQuantity1}>5 Item</Text>
                </View>
                <View style={styles.viewQuantityProps}>
                  <Text style={styles.textQuantityMain}>Total Qty</Text>
                  <Text style={styles.textQuantity}>:</Text>
                  <Text style={styles.textQuantity1}>10</Text>
                </View>
              </View>

              {/* barcode */}
              <View style={{marginLeft: 30}}>
                <Barcode
                  maxWidth={175}
                  format="CODE128"
                  value="SPPC/H/08/24/05975"
                  width={100}
                  height={35}
                  onError={error => console.log(error)}
                />
                <Text
                  style={{
                    marginTop: 4,
                    textAlign: 'center',
                    fontSize: 10,
                    fontFamily: 'Roboto',
                    fontWeight: '400',
                    color: 'black',
                  }}>
                  SPSO/H/08/24/04140
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ViewShot>
      <View style={{flex: 1}}>
        <TouchableOpacity
          onPress={PrintLabel}
          style={{
            flex: 1,
            padding: 10,
            backgroundColor: Globalstyle.redColor,
            borderBottomEndRadius: 10,
            borderBottomStartRadius: 10,
          }}>
          <Text
            style={{
              textAlign: 'center',
              color: 'white',
              fontWeight: 'bold',
              fontFamily: 'Roboto',
              fontSize: 16,
            }}>
            Print
          </Text>
        </TouchableOpacity>
      </View>
      {/* <Button onPress={PrintLabel} title="print" /> */}
    </View>
  );
}

const styles = StyleSheet.create({
  textQuantity1: {
    fontSize: 10,
    fontWeight: '400',
    color: 'black',
    fontFamily: 'Roboto',
  },
  textQuantity: {
    fontSize: 10,
    fontWeight: '400',
    color: 'black',
    fontFamily: 'Roboto',
    marginHorizontal: 10,
  },
  textQuantityMain: {
    fontSize: 10,
    fontWeight: '700',
    color: 'black',
    fontFamily: 'Roboto',
    width: 47,
  },
  viewQuantityContainer: {
    width: 95,
    marginTop: 6,
    marginLeft: 12,
    marginBottom: 18,
  },
  viewQuantityProps: {
    flexDirection: 'row',
  },
});
