import {
  Image,
  Modal,
  PermissionsAndroid,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';
import Gap from '../Gap';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {Camera, useCameraDevice} from 'react-native-vision-camera';
import {check, PERMISSIONS, request, RESULTS} from 'react-native-permissions';
import Icons from 'react-native-vector-icons/MaterialIcons';
import {isAxiosError} from 'axios';
import ImageResizer from 'react-native-image-resizer';
import RNFS from 'react-native-fs';
import {launchImageLibrary} from 'react-native-image-picker';
import Toast from 'react-native-toast-message';
import EncryptedStorage from 'react-native-encrypted-storage';
import {Dropdown} from 'react-native-element-dropdown';
import BaseApi from '../../API/BaseApi';

export default function ModalKonfirmasiPengiriman({
  visible,
  onRequestClose,
  todaysDate,
  data,
  navigatePackScreen,
  expedisi,
}) {
  const [hasPermission, setHasPermission] = useState(false);

  async function checkCameraPermission() {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          setHasPermission(true);
        } else {
          console.log('Camera permission denied');
        }
      } else if (Platform.OS === 'ios') {
        const permissionStatus = await check(PERMISSIONS.IOS.CAMERA);
        if (permissionStatus === RESULTS.GRANTED) {
          setHasPermission(true);
        } else if (permissionStatus === RESULTS.DENIED) {
          const requestStatus = await request(PERMISSIONS.IOS.CAMERA);
          if (requestStatus === RESULTS.GRANTED) {
            setHasPermission(true);
          } else {
            setHasPermission(false);
          }
        } else {
          setHasPermission(false);
        }
      }
    } catch (error) {
      console.log('error check camera permission:', error);
    }
  }

  useEffect(() => {
    checkCameraPermission();
  }, []);

  const camera = useRef(null);

  const [photo, setPhoto] = useState(null);
  const [showCamera, setShowCamera] = useState(false);
  const [base64Photo, setBase64Photo] = useState(null);

  const device = useCameraDevice('back');

  const takePhoto = async () => {
    try {
      if (camera.current) {
        const photo = await camera.current.takePhoto();
        const compressedBase64 = await compressPhoto(photo.path);
        setPhoto(photo.path);
        setBase64Photo(compressedBase64);
        setModalCamera(false);
        setModalOption(false);
      }
    } catch (error) {
      console.error('Error taking photo:', error);
    }
  };
  const compressPhoto = async photoPath => {
    try {
      const resizedImage = await ImageResizer.createResizedImage(
        photoPath,
        800,
        800,
        'JPEG',
        80,
      );

      const stat = await RNFS.stat(resizedImage.uri);

      if (stat.size <= 300 * 1024) {
        const base64Image = await RNFS.readFile(resizedImage.uri, 'base64');
        return base64Image;
      } else {
        console.error('Image size is too large.');
      }
    } catch (error) {
      console.error('Error compressing photo:', error);
    }
  };

  const [modalCamera, setModalCamera] = useState(false);

  const date = new Date();
  const formattedDate = date.toISOString().split('T')[0];

  const [airwayBillNo, setAirwayBillNo] = useState('');
  const [pickupName, setPickupName] = useState('');

  const isSubmitDisabled =
    data.DeliveryMethod === 'SPU'
      ? !base64Photo || !pickupName // SPU: Foto dan pickupName wajib ada
      : !base64Photo; // DLV: Hanya foto yang wajib ada
  const [expeditionCode, setExpeditionCode] = useState(data.DeliveryExpedition);
  const [expeditionName, setExpeditionName] = useState(
    data.DeliveryExpeditionName,
  );

  // const dataitem123 = {
  //   airwaybill_no: airwayBillNo,
  //   delivery_date: formattedDate,
  //   delivery_image: `${base64Photo}`,
  //   expedition_code: expeditionCode,
  //   expedition_name: expeditionName,
  //   packing_list_no: data.PackListDocNo,
  //   pickup_name: pickupName,
  // };

  // console.log(JSON.stringify(dataitem123, null, 2));

  const submit = async () => {
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      const response = await BaseApi.post(
        '/update-packing-list',
        {
          airwaybill_no: airwayBillNo,
          delivery_date: formattedDate,
          delivery_image: `${base64Photo}`,
          expedition_code: expeditionCode,
          expedition_name: expeditionName,
          packing_list_no: data.PackListDocNo,
          pickup_name: pickupName,
        },
        {
          headers: {Authorization: `bearer ${userToken.accessToken}`},
        },
      );
      Toast.show({
        type: 'success',
        text1: `Sukses Konfirmasi ${
          data.DeliveryMethod === 'DLV' ? 'Pengiriman' : 'Pengambilan'
        } barang `,
        text2: `Nomor Packing ${data.PackListDocNo}`,
        visibilityTime: 4000,
      });
      onRequestClose();
      navigatePackScreen();
      // console.log(response.data);
    } catch (error) {
      if (isAxiosError(error)) {
        console.error('Axios Error:', error.response?.data);
        Toast.show({
          type: 'error',
          text1: error.response?.data.ResponseDesc,
          text2: error.response?.data.Message,
        });
      } else {
        console.error('Error:', error.message);
      }
    }
  };

  const [modalOption, setModalOption] = useState(false);

  const selectImageFromGallery = async () => {
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        includeBase64: false,
      });

      if (result.assets && result.assets.length > 0) {
        const selectedPhoto = result.assets[0];
        const compressedBase64 = await compressPhoto(selectedPhoto.uri); // Kompres foto

        if (compressedBase64) {
          setPhoto(selectedPhoto.uri); // Set path asli gambar
          setBase64Photo(compressedBase64); // Simpan base64 dari gambar terkompres
          setModalOption(false); // Tutup modal opsi
        }
      }
    } catch (error) {
      console.error('Error selecting image:', error);
    }
  };

  const handleExpeditionChange = item => {
    setExpeditionCode(item.ExpeditionCode);
    setExpeditionName(item.ExpeditionName);
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      onRequestClose={onRequestClose}
      transparent={true}>
      <Pressable style={styles.modalBackdrop} />
      <View style={styles.modalContainer}>
        <View style={styles.modalBackground}>
          <View style={styles.headerTitle}>
            <Text style={[styles.textBlack, Globalstyle.text16700]}>
              {data.DeliveryMethod === 'DLV'
                ? 'Konfirmasi Pengiriman Barang'
                : 'Konfirmasi Pengambilan Barang'}
            </Text>
            <Gap height={wp(1)} />
            <Text style={[Globalstyle.text10400, styles.textBlack]}>
              {data.PackListDocNo} - {data.CustomerName}
            </Text>
            <Gap height={wp(1.5)} />
          </View>

          {/* Tanggal Kirim */}
          <View style={styles.itemData}>
            <Text style={[Globalstyle.text12400, styles.textBlack]}>
              Tanggal Kirim
            </Text>
            <Gap height={wp(2)} />
            <Text style={[Globalstyle.text12700, styles.textBlack]}>
              {todaysDate}
            </Text>
          </View>

          {/* unggah foto */}
          <View style={styles.itemData}>
            <View style={{flexDirection: 'row'}}>
              <Text style={[Globalstyle.text12400, styles.textBlack]}>
                Unggah Foto{' '}
              </Text>
              <Text style={[styles.textRed, Globalstyle.text12400]}>*</Text>
              <Text
                style={[
                  Globalstyle.text10400,
                  {color: Globalstyle.placeholderTextColor},
                ]}>
                {' '}
                Maks 300kb
              </Text>
            </View>
            <Gap height={wp(2)} />
            {photo ? (
              <View>
                <Image
                  source={{uri: `file://${photo}`}}
                  style={styles.photoPreview}
                />
                <TouchableOpacity
                  onPress={() => {
                    setPhoto(null), setBase64Photo(null);
                  }}
                  style={{
                    position: 'absolute',
                    top: wp(2),
                    right: wp(2),
                    backgroundColor: 'white',
                    borderRadius: wp(3),
                  }}>
                  <Icon name="delete" size={wp(6)} color={'#00000080'} />
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                onPress={() => {
                  setModalOption(true);
                  // setShowCamera(true), setModalCamera(true);
                }}
                style={{
                  backgroundColor: Globalstyle.lightWhiteColor,
                  width: wp(33),
                  borderRadius: wp(2),
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingVertical: wp(3),
                    paddingHorizontal: wp(2),
                  }}>
                  <Icon name="camera" size={wp(5)} color={'#00000080'} />
                  <Gap width={wp(3)} />
                  <Text style={[Globalstyle.text12400, styles.textBlack]}>
                    Ambil Gambar
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          </View>

          {/* Metode Pengiriman */}
          {data.DeliveryMethod === 'DLV' && (
            <View style={styles.itemData}>
              <View style={{flexDirection: 'row'}}>
                <Text style={[Globalstyle.text12400, styles.textBlack]}>
                  Ekspedisi{' '}
                </Text>
                <Text style={[Globalstyle.text10400, styles.textRed]}>*</Text>
              </View>
              <Gap height={wp(2)} />
              <Dropdown
                data={expedisi}
                labelField={'ExpeditionName'}
                valueField={'ExpeditionCode'}
                value={data?.DeliveryExpedition}
                onChange={handleExpeditionChange}
                style={styles.dropdown}
                itemTextStyle={[Globalstyle.text12400, styles.textBlack]}
                selectedTextStyle={[Globalstyle.text12400, styles.textBlack]}
                inputSearchStyle={[Globalstyle.text12400, styles.textBlack]}
                searchPlaceholder="Pilih Ekspedisi"
                search
              />
            </View>
          )}

          {/* Nomer Resi */}
          {data.DeliveryMethod === 'DLV' && (
            <View style={styles.viewTextInput}>
              <Text style={[Globalstyle.text12400, styles.textBlack]}>
                No. Resi
              </Text>
              <Gap height={wp(2)} />
              <TextInput
                placeholder="Masukan No. Resi"
                placeholderTextColor={Globalstyle.placeholderTextColor}
                style={styles.textInput}
                value={airwayBillNo}
                onChangeText={text => setAirwayBillNo(text)}
              />
            </View>
          )}

          {/* Diambil oleh */}
          {(data.DeliveryMethod === '' || data.DeliveryMethod === 'SPU') && (
            <View style={styles.viewTextInput}>
              <View style={{flexDirection: 'row', alignItems: 'flex-start'}}>
                <Text style={[Globalstyle.text12400, styles.textBlack]}>
                  Diambil Oleh
                </Text>
                <Text style={[Globalstyle.text10400, styles.textRed]}> *</Text>
              </View>
              <Gap height={wp(2)} />
              <TextInput
                placeholder="Diambil oleh"
                autoCapitalize="words"
                placeholderTextColor={Globalstyle.placeholderTextColor}
                style={styles.textInput}
                value={pickupName}
                onChangeText={text => {
                  const onlyLetters = text.replace(/[^a-zA-Z\s]/g, '');
                  setPickupName(onlyLetters);
                }}
              />
            </View>
          )}

          {/* btn Action */}
          <View style={styles.btnAction}>
            <TouchableOpacity
              disabled={isSubmitDisabled}
              onPress={() => {
                submit();
              }}
              style={isSubmitDisabled ? styles.btnYesDisabled : styles.btnYes}>
              <Text style={[Globalstyle.text12700, styles.textSimpan]}>
                Simpan
              </Text>
            </TouchableOpacity>
            <Gap height={wp(2)} />
            <TouchableOpacity onPress={onRequestClose} style={styles.btnNo}>
              <Text style={[Globalstyle.text12400, styles.textBatal]}>
                Batalkan
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* modal option photo */}
      <Modal visible={modalOption} transparent>
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setModalOption(false)}
        />
        <View style={{flex: 1, justifyContent: 'flex-end'}}>
          {/* container */}
          <View
            style={{
              backgroundColor: 'white',
              borderTopLeftRadius: wp(2),
              borderTopRightRadius: wp(2),
            }}>
            {/* header */}
            <View
              style={{
                marginHorizontal: wp(4),
                marginTop: wp(6),
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <Text
                style={{
                  fontSize: wp(3.5),
                  fontWeight: '700',
                  color: 'black',
                  fontFamily: 'Roboto',
                }}>
                Metode Unggah Foto
              </Text>
            </View>

            {/* action btn camera */}
            <View style={{margin: wp(4)}}>
              {/* ambil gambar camera */}
              <TouchableOpacity
                onPress={() => {
                  setShowCamera(true), setModalCamera(true);
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: Globalstyle.lightWhiteColor,
                    padding: wp(4),
                    borderRadius: wp(2),
                  }}>
                  <Icon name="camera" size={wp(6)} color="#00000080" />
                  {/* <Gap width={wp(4)} /> */}
                  <Text
                    style={{
                      fontSize: wp(3),
                      fontWeight: '400',
                      color: Globalstyle.blackColor,
                      fontFamily: 'Roboto',
                      marginHorizontal: wp(3),
                      flex: 1,
                    }}>
                    Ambil Gambar Langsung
                  </Text>
                  <Icon name="chevron-right" size={wp(6)} color="#00000080" />
                </View>
              </TouchableOpacity>

              <Gap height={wp(4)} />

              {/* ambil gambar galeri */}
              <TouchableOpacity onPress={selectImageFromGallery}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: Globalstyle.lightWhiteColor,
                    padding: wp(4),
                    borderRadius: wp(2),
                  }}>
                  <Icons
                    name="add-photo-alternate"
                    size={wp(6)}
                    color="#00000080"
                  />
                  {/* <Gap width={wp(4)} /> */}
                  <Text
                    style={{
                      fontSize: wp(3),
                      fontWeight: '400',
                      color: Globalstyle.blackColor,
                      fontFamily: 'Roboto',
                      marginHorizontal: wp(3),
                      flex: 1,
                    }}>
                    Ambil Gambar Dari Galery
                  </Text>
                  <Icon name="chevron-right" size={wp(6)} color="#00000080" />
                </View>
              </TouchableOpacity>
            </View>
            <Gap height={wp(6)} />
          </View>
        </View>
      </Modal>

      {/* modal camera */}
      <Modal visible={modalCamera} onRequestClose={() => setModalCamera(false)}>
        {showCamera && device && (
          <View style={{flex: 1}}>
            <Camera
              ref={camera}
              device={device}
              style={{width: '100%', height: '100%'}}
              isActive={showCamera}
              photo={true}
            />
            <View
              style={{
                position: 'absolute',
                bottom: 20,
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
              }}>
              <TouchableOpacity
                onPress={() => takePhoto()}
                style={{
                  backgroundColor: 'white',
                  borderRadius: 50,
                  padding: 15,
                  alignItems: 'center',
                }}>
                <Text style={{color: 'black', fontSize: 16}}>Ambil Gambar</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Modal>
    </Modal>
  );
}

const styles = StyleSheet.create({
  itemData: {
    marginHorizontal: wp(4),
    marginBottom: wp(4),
  },
  btnAction: {
    marginHorizontal: wp(4),
    marginVertical: wp(5),
  },
  textBatal: {
    color: Globalstyle.blackColor,
    textAlign: 'center',
  },
  textSimpan: {
    color: Globalstyle.whiteColor,
    textAlign: 'center',
  },
  dropdown: {
    width: wp(50),
    backgroundColor: Globalstyle.lightWhiteColor,
    paddingHorizontal: wp(2),
    paddingVertical: wp(3),
  },
  textInput: {
    backgroundColor: Globalstyle.lightWhiteColor,
    borderRadius: wp(2),
    fontSize: wp(3),
    paddingVertical: wp(3),
    paddingHorizontal: wp(2),
    color: Globalstyle.blackColor,
  },
  viewTextInput: {
    marginHorizontal: wp(4),
    paddingBottom: wp(4),
    borderBottomWidth: wp(0.25),
    borderBottomColor: Globalstyle.placeholderTextColor,
  },
  headerTitle: {
    marginTop: wp(5),
    marginHorizontal: wp(4),
    marginBottom: wp(6),
    borderBottomWidth: wp(0.25),
    borderColor: Globalstyle.lightGreyColor,
  },
  modalBackground: {
    backgroundColor: Globalstyle.whiteColor,
    marginHorizontal: wp(10),
    borderRadius: wp(2),
  },
  photoPreview: {
    width: '100%',
    height: wp(50),
  },
  btnYesDisabled: {
    paddingVertical: wp(3),
    borderRadius: wp(2),
    backgroundColor: Globalstyle.lightGreyColor,
    paddingHorizontal: wp(4),
  },
  btnYes: {
    paddingVertical: wp(3),
    borderRadius: wp(2),
    backgroundColor: Globalstyle.redColor,
    paddingHorizontal: wp(4),
  },
  btnNo: {
    borderWidth: wp(0.25),
    paddingVertical: wp(3),
    borderRadius: wp(2),
    paddingHorizontal: wp(8),
    borderColor: Globalstyle.borderColor,
  },
  textBlack: {
    color: Globalstyle.blackColor,
  },
  textRed: {
    color: Globalstyle.redColor,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  modalBackdrop: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    backgroundColor: Globalstyle.backdropColor,
  },
});
