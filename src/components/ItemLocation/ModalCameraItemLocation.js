import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  PermissionsAndroid,
  ActivityIndicator,
  Linking,
  Alert,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {
  Camera,
  useCameraDevice,
  useCameraDevices,
  useCodeScanner,
} from 'react-native-vision-camera';
import {useIsFocused} from '@react-navigation/native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {PERMISSIONS, check, request, RESULTS} from 'react-native-permissions';
import Gap from '../Gap';

export default function ModalCamera({
  visible,
  onPressVisible,
  scannedData,
  data,
}) {
  const device = useCameraDevice('back');
  const [hasPermission, setHasPermission] = useState(false);
  const [scanned, setScanned] = useState(false);
  const isFocused = useIsFocused();

  // console.log(JSON.stringify(data, null, 2));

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

  const PermissionsPage = () => (
    <Modal transparent>
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          flex: 1,
          //   backgroundColor: 'white',
        }}>
        <View style={styles.viewModalPermission}>
          <Icon name="warning" size={wp(6)} color={Globalstyle.redColor} />
          <Gap width={wp(5)} />
          <Text style={{color: 'black', fontSize: 16}}>
            Izin Kamera Diperlukan
          </Text>
          <Gap width={wp(5)} />
          <TouchableOpacity>
            <View style={styles.viewModalHeader}>
              <Icon
                name="refresh"
                size={wp(6)}
                color={Globalstyle.redColor}
                onPress={async () => {
                  await Linking.openSettings();
                }}
              />
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  const barcodeTypes = data?.ItemCode !== '' ? ['qr'] : ['code-128'];

  const codeScanner = useCodeScanner({
    codeTypes: barcodeTypes,
    onCodeScanned: codes => {
      if (!scanned) {
        setScanned(true);
        onCodeRead(codes[0].value);
      }
    },
  });
  const onCodeRead = value => {
    if (value) {
      scannedData(value);
      setTimeout(() => {
        setScanned(false);
        onPressVisible();
      }, 1000);
    }
  };

  if (!hasPermission) return <PermissionsPage />;
  if (!device) return <Text>Loading camera...</Text>;
  // if (scanned) {
  //   setInterval(() => onPressVisible, 1000);
  //   return (
  //     <View style={styles.viewLoading}>
  //       {/* <View style={styles.viewLoadingModal}>
  //         <ActivityIndicator size="large" color="black" />
  //       </View> */}
  //     </View>
  //   );
  // }

  return (
    <Modal visible={visible} onRequestClose={onPressVisible}>
      <View style={styles.container}>
        {isFocused && (
          <View style={{flex: 1}}>
            <Camera
              style={{width: '100%', height: '100%'}}
              device={device}
              isActive={isFocused}
              codeScanner={codeScanner}
              // onError={error => console.log('Camera error:', error)}
            />
            <View
              style={{
                position: 'absolute',
                width: wp(80),
                alignSelf: 'center',
                top: wp(35),
              }}>
              <View
                style={{
                  borderWidth: wp(0.5),
                  borderRadius: wp(10),
                  borderColor: Globalstyle.redColor,
                  height: wp(80),
                }}
              />
              <View style={{alignSelf: 'center', marginTop: wp(72)}}>
                <TouchableOpacity
                  onPress={onPressVisible}
                  style={{
                    backgroundColor: Globalstyle.redColor,
                    paddingHorizontal: wp(25),
                    paddingVertical: wp(3),
                    borderRadius: wp(5),
                  }}>
                  <Text
                    style={{
                      color: 'white',
                      fontFamily: 'Roboto',
                      fontSize: wp(4),
                      fontWeight: '700',
                    }}>
                    Kembali
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  viewModalPermission: {
    height: wp(20),
    width: '80%',
    backgroundColor: '#e8e8e8',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: wp(5),
  },
  viewLoadingModal: {
    backgroundColor: 'white',
    width: wp(50),
    height: wp(50),
    borderRadius: wp(12.5),
    justifyContent: 'center',
  },
  viewLoading: {
    flex: 1,
    backgroundColor: Globalstyle.blackColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: Globalstyle.blackColor,
  },
});
