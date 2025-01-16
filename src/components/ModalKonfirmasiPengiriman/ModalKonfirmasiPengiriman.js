import {
  Image,
  Linking,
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
import {
  Camera,
  useCameraDevice,
  useCameraDevices,
  useCameraPermission,
} from 'react-native-vision-camera';
import {check, PERMISSIONS, request, RESULTS} from 'react-native-permissions';
import Icons from 'react-native-vector-icons/MaterialIcons';

export default function ModalKonfirmasiPengiriman({
  visible,
  onRequestClose,
  todaysDate,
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

  // const PermissionsPage = () => (
  //   <Modal transparent>
  //     <View
  //       style={{
  //         justifyContent: 'center',
  //         alignItems: 'center',
  //         flex: 1,
  //         //   backgroundColor: 'white',
  //       }}>
  //       <View style={styles.viewModalPermission}>
  //         <Icons name="warning" size={wp(6)} color={Globalstyle.redColor} />
  //         <Gap width={wp(5)} />
  //         <Text style={{color: 'black', fontSize: 16}}>
  //           Izin Kamera Diperlukan
  //         </Text>
  //         <Gap width={wp(5)} />
  //         <TouchableOpacity>
  //           <View style={styles.viewModalHeader}>
  //             <Icons
  //               name="refresh"
  //               size={wp(6)}
  //               color={Globalstyle.redColor}
  //               onPress={async () => {
  //                 await Linking.openSettings();
  //               }}
  //             />
  //           </View>
  //         </TouchableOpacity>
  //       </View>
  //     </View>
  //   </Modal>
  // );

  // if (!hasPermission) return <PermissionsPage />;

  const camera = useRef(null);

  const [photo, setPhoto] = useState(null);
  const [showCamera, setShowCamera] = useState(false);

  const device = useCameraDevice('back');

  const takePhoto = async () => {
    try {
      if (camera.current) {
        const photo = await camera.current.takePhoto();
        setPhoto(photo.path); // Simpan path gambar
        setModalCamera(false); // Tutup modal kamera
      }
    } catch (error) {
      console.error('Error taking photo:', error);
    }
  };

  const [modalCamera, setModalCamera] = useState(false);

  return (
    <Modal
      visible={visible}
      animationType="fade"
      onRequestClose={onRequestClose}
      transparent={true}>
      <Pressable style={styles.modalBackdrop} onPress={onRequestClose} />
      <View style={styles.modalContainer}>
        <View
          style={{
            backgroundColor: 'white',
            marginHorizontal: wp(10),
            borderRadius: wp(2),
          }}>
          <View
            style={{
              marginTop: wp(5),
              marginHorizontal: wp(4),
              marginBottom: wp(6),
              //   backgroundColor: 'red',
            }}>
            <Text style={styles.textTitle}>Konfirmasi Pengiriman Barang</Text>
          </View>

          {/* Tanggal Kirim */}
          <View style={{marginHorizontal: wp(4), marginBottom: wp(4)}}>
            <Text style={styles.textDesc}>Tanggal Kirim</Text>
            <Gap height={wp(2)} />
            <Text style={styles.textCaption}>{todaysDate}</Text>
          </View>

          {/* unggah foto */}
          <View
            style={{
              marginHorizontal: wp(4),
              marginBottom: wp(4),
            }}>
            <View style={{flexDirection: 'row'}}>
              <Text style={styles.textDesc}>Unggah Foto </Text>
              <Text style={{color: 'red', fontSize: wp(3), fontWeight: '400'}}>
                *
              </Text>
              <Text
                style={{
                  fontSize: wp(2.5),
                  fontWeight: '400',
                  color: Globalstyle.placeholderTextColor,
                  fontFamily: 'Roboto',
                }}>
                {' '}
                Maks 300kb
              </Text>
            </View>
            <Gap height={wp(2)} />
            {photo ? (
              <Image
                source={{uri: `file://${photo}`}}
                style={styles.photoPreview}
              />
            ) : (
              <TouchableOpacity
                onPress={() => {
                  setShowCamera(true), setModalCamera(true);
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
                  <Text style={styles.textDesc}>Ambil Gambar</Text>
                </View>
              </TouchableOpacity>
            )}
          </View>

          {/* Metode Pengiriman */}
          <View style={{marginHorizontal: wp(4), marginBottom: wp(4)}}>
            <View style={{flexDirection: 'row'}}>
              <Text style={styles.textDesc}>Metode Expedisi </Text>
              <Text style={{color: 'red', fontSize: wp(3), fontWeight: '400'}}>
                *
              </Text>
            </View>
            <Gap height={wp(2)} />
            <View
              style={{
                backgroundColor: Globalstyle.lightWhiteColor,
                width: wp(33),
                borderRadius: wp(2),
                paddingLeft: wp(2),
                paddingVertical: wp(3),
              }}>
              <Text style={styles.textCaption}>JNE</Text>
            </View>
          </View>

          {/* Nomer Resi */}
          <View
            style={{
              marginHorizontal: wp(4),
              paddingBottom: wp(4),
              borderBottomWidth: wp(0.25),
              borderBottomColor: Globalstyle.placeholderTextColor,
            }}>
            <Text style={styles.textDesc}>No. Resi</Text>
            <Gap height={wp(2)} />
            <TextInput
              placeholder="Masukan No. Resi"
              style={{
                backgroundColor: Globalstyle.lightWhiteColor,
                borderRadius: wp(2),
                fontSize: wp(3),
                paddingVertical: wp(3),
                paddingHorizontal: wp(2),
              }}
            />
          </View>

          {/* btn Action */}
          <View
            style={{
              marginHorizontal: wp(4),
              marginVertical: wp(5),
            }}>
            <TouchableOpacity style={styles.btnYes}>
              <Text
                style={{
                  fontSize: wp(3),
                  fontWeight: '700',
                  color: 'white',
                  fontFamily: 'Roboto',
                  textAlign: 'center',
                }}>
                Simpan
              </Text>
            </TouchableOpacity>
            <Gap height={wp(2)} />
            <TouchableOpacity onPress={onRequestClose} style={styles.btnNo}>
              <Text
                style={{
                  fontSize: wp(3),
                  fontWeight: '400',
                  color: 'black',
                  fontFamily: 'Roboto',
                  textAlign: 'center',
                }}>
                Batalkan
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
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
  photoPreview: {
    width: '100%',
    height: 200,
    marginBottom: 10,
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
  textCaption: {
    fontSize: wp(3),
    fontWeight: '700',
    color: Globalstyle.blackColor,
    fontFamily: 'Roboto',
  },
  textDesc: {
    fontSize: wp(3),
    fontWeight: '400',
    color: Globalstyle.blackColor,
    fontFamily: 'Roboto',
  },
  textTitle: {
    fontSize: wp(4),
    color: Globalstyle.blackColor,
    fontWeight: '700',
    fontFamily: 'Roboto',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  modalBackdrop: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    backgroundColor: '#00000066',
  },
});
