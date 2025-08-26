import {
  Alert,
  PermissionsAndroid,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Globalstyle from '../../../style/globalstyle';
import QRCode from 'react-native-qrcode-svg';
import Gap from '../../Gap';
import Barcode from 'react-native-barcode-svg';
import ViewShot from 'react-native-view-shot';
import RNFS from 'react-native-fs';
import {CameraRoll} from '@react-native-camera-roll/camera-roll';
import Toast from 'react-native-toast-message';
import {GlobalContext} from '../../../context/GlobalContext';

export default function PreviewPrintLabel({
  mainData,
  option,
  lokasiRefs,
  itemRefs,
  onDownload,
}) {
  const [labelLokasi, setLabelLokasi] = useState(false);
  const [labelItem, setLabelItem] = useState(false);

  const saveRefs = useRef([]);

  useEffect(() => {
    if (option === 'Semua Label') {
      setLabelItem(true);
      setLabelLokasi(true);
    } else if (option === 'Label Lokasi') {
      setLabelItem(false);
      setLabelLokasi(true);
    } else if (option === 'Label Item') {
      setLabelItem(true);
      setLabelLokasi(false);
    }
  }, [option]);

  const requestStoragePermission = async () => {
    if (Platform.OS === 'android' && Platform.Version < 33) {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        {
          title: 'Storage Permission',
          message: 'App needs access to your storage to save images.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const captureAndSave = useCallback(async (ref, index) => {
    if (!ref) {
      Alert.alert('Error', 'Gagal menangkap gambar. Ref tidak ditemukan.');
      return;
    }

    try {
      const hasPermission = await requestStoragePermission();
      if (!hasPermission) {
        Alert.alert(
          'Permission Denied',
          'Storage permission is required to save images.',
        );
        return;
      }

      // const filePath = `${RNFS.DocumentDirectoryPath}/tempImage.png`;
      // const fileName = `Label_${index + 1}`;
      const uri = await ref.capture();
      if (!uri) {
        Alert.alert('Error', 'Gagal menangkap gambar.');
        return;
      }
      const filePath = uri;
      const fileName = `Label_${index + 1}`;
      await CameraRoll.save(filePath, {
        type: 'photo',
        name: fileName,
      });

      Toast.show({
        type: 'success',
        text1: 'Gambar berhasil disimpan ke galeri.',
      });
    } catch (error) {
      console.error('Error saving image:', error);
      Toast.show({type: 'error', text1: 'Gagal menyimpan gambar.'});
    }
  }, []);

  const {userPrivilege} = useContext(GlobalContext);

  const privilegeItemLocation = (userPrivilege?.menus || []).find(
    menu => menu.menu_name === 'Item Location',
  );

  const dateNow = new Date();

  const datePart = dateNow
    .toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
    .replace(/\./g, '')
    .toLocaleUpperCase();

  const hour = dateNow.getHours().toString().padStart(2, '0');
  const minute = dateNow.getMinutes().toString().padStart(2, '0');
  const second = dateNow.getSeconds().toString().padStart(2, '0');

  const formattedDate = `${datePart}, ${hour}:${minute}:${second}`;

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      {mainData.map((item, index) => (
        <View
          key={index}
          style={{
            borderWidth: wp(0.25),
            borderRadius: wp(2),
            marginBottom: hp(2),
            borderColor: Globalstyle.lightGreyColor,
          }}>
          {/* Header */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginVertical: hp(1.5),
              paddingHorizontal: wp(3),
              borderBottomWidth: wp(0.25),
              paddingBottom: hp(1.5),
              borderColor: Globalstyle.lightGreyColor,
            }}>
            <View style={{width: wp(75)}}>
              <Text
                style={[
                  Globalstyle.text14700,
                  styles.textBlack,
                  {marginBottom: hp(1)},
                ]}>
                {option}
              </Text>
              <Text style={[Globalstyle.text12400, styles.textBlack]}>
                {item.WarehouseCode} - {item.WarehouseName}
              </Text>
            </View>
            {privilegeItemLocation?.allow_download === false ? null : (
              <TouchableOpacity
                onPress={() => {
                  captureAndSave(saveRefs.current[index], index),
                    onDownload(item);
                }}>
                <Icon name="download" size={hp(3)} color="black" />
              </TouchableOpacity>
            )}
          </View>

          <ViewShot
            ref={i => (saveRefs.current[index] = i)}
            options={{format: 'png', quality: 1}}>
            {/* label Lokasi */}
            {labelLokasi && (
              <View style={{paddingHorizontal: wp(3)}}>
                <ViewShot
                  ref={el => (lokasiRefs.current[index] = el)}
                  style={{
                    backgroundColor: 'white',
                    marginBottom: hp(1.5),
                  }}
                  options={{format: 'png', quality: 1}}>
                  <View
                    style={{
                      borderWidth: wp(0.5),
                      borderRadius: wp(2),
                      borderColor: Globalstyle.blackColor,
                      height: wp(35),
                      alignItems: 'center',
                      flexDirection: 'row',
                      paddingLeft: wp(6),
                      flex: 1,
                    }}>
                    <QRCode value={item.LocationCode} size={wp(23)} />
                    <Text
                      style={[
                        Globalstyle.text32700,
                        styles.textBlack,
                        {
                          marginLeft: wp(6),
                          width: wp(47),
                        },
                      ]}>
                      {item.LocationCode}
                    </Text>
                  </View>
                  <View
                    style={{
                      borderBottomWidth: wp(0.5),
                    }}>
                    <Text
                      style={[
                        Globalstyle.text12400,
                        styles.textBlack,
                        {
                          textAlign: 'right',
                          marginRight: wp(2),
                          marginTop: hp(0.5),
                          marginBottom: hp(2.5),
                        },
                      ]}>
                      {formattedDate}
                    </Text>
                  </View>
                </ViewShot>
              </View>
            )}

            {/* label Item */}
            {labelItem && (
              <View
                style={{
                  paddingHorizontal: wp(3),
                  marginTop: hp(2),
                }}>
                <ViewShot
                  ref={el => (itemRefs.current[index] = el)}
                  style={{backgroundColor: 'white', marginBottom: hp(1.5)}}
                  options={{format: 'png', quality: 1}}>
                  <View
                    style={{
                      borderWidth: wp(0.5),
                      borderRadius: wp(2),
                      borderColor: Globalstyle.blackColor,
                      paddingVertical: hp(1.5),
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flex: 1,
                    }}>
                    <View
                      style={{
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginHorizontal: wp(1),
                      }}>
                      <Text
                        style={[
                          Globalstyle.text20700,
                          styles.textBlack,
                          {
                            marginBottom: hp(1),
                            textAlign: 'center',
                          },
                        ]}>
                        {item.ItemCode}
                      </Text>
                      <Text
                        style={[
                          Globalstyle.text16700,
                          styles.textBlack,
                          {marginBottom: hp(1), textAlign: 'center'},
                        ]}>
                        {item.ItemName}
                      </Text>
                      <View
                        style={{
                          flexDirection: 'row',
                          width: wp(80),
                          alignSelf: 'center',
                        }}>
                        <View
                          style={{
                            flex: 1,
                            alignItems: 'center',
                          }}>
                          <Barcode
                            value={`${item.ItemCode}`}
                            height={hp(6)}
                            maxWidth={wp(100)}
                            singleBarWidth={wp(0.5)}
                          />
                        </View>
                        <View
                          style={{
                            marginLeft: wp(2),
                            width: wp(7),
                            height: wp(7),
                            borderRadius: hp(10),
                            justifyContent: 'center',
                            alignItems: 'center',
                            borderWidth: wp(0.5),
                            alignSelf: 'flex-end',
                            borderColor: Globalstyle.blackColor,
                          }}>
                          <Text
                            style={[Globalstyle.text16700, styles.textBlack]}>
                            {item.MovingCode}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>
                  <View
                    style={{
                      borderBottomWidth: wp(0.5),
                    }}>
                    <Text
                      style={[
                        Globalstyle.text12400,
                        styles.textBlack,
                        {
                          textAlign: 'right',
                          marginRight: wp(2),
                          marginTop: hp(0.5),
                          marginBottom: hp(2.5),
                        },
                      ]}>
                      {formattedDate}
                    </Text>
                  </View>
                </ViewShot>
              </View>
            )}
          </ViewShot>
        </View>
      ))}
      <Gap height={hp(15)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  textBlack: {
    color: Globalstyle.blackColor,
  },
});
