import {
  View,
  Text,
  StyleSheet,
  Alert,
  PermissionsAndroid,
  ActivityIndicator,
  TouchableOpacity,
  Linking,
  Platform,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {
  Camera,
  useCameraDevice,
  useCameraDevices,
  useCodeScanner,
} from 'react-native-vision-camera';
import {useIsFocused} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Gap from '../components/Gap';
import Globalstyle from '../style/globalstyle';
import {PERMISSIONS, check, request, RESULTS} from 'react-native-permissions';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function QRCodeScanner({navigation}) {
  const device = useCameraDevice('back');
  const [hasPermission, setHasPermission] = useState(false);
  const [scanned, setScanned] = useState(false);
  const isFocused = useIsFocused();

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
    <View style={{justifyContent: 'center', alignItems: 'center', flex: 1}}>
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
  );

  const codeScanner = useCodeScanner({
    codeTypes: ['qr', 'ean-13'],
    onCodeScanned: codes => {
      if (!scanned) {
        setScanned(true);
        onCodeRead(codes[0].value);
      }
    },
  });
  const onCodeRead = value => {
    if (value) {
      navigation.replace('PickingList', {qrCode: value});
    }
  };

  if (!hasPermission) return <PermissionsPage />;
  if (!device) return <Text>Loading camera...</Text>;
  if (scanned) {
    return (
      <View style={styles.viewLoading}>
        <View style={styles.viewLoadingModal}>
          <ActivityIndicator size="large" color="black" />
        </View>
      </View>
    );
  }

  return (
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
          </View>
        </View>
      )}
    </View>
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
