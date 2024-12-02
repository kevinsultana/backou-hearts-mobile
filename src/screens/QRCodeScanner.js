import {
  View,
  Text,
  StyleSheet,
  Alert,
  PermissionsAndroid,
  ActivityIndicator,
  TouchableOpacity,
  Linking,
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

export default function QRCodeScanner({navigation}) {
  const device = useCameraDevice('back');
  const [hasPermission, setHasPermission] = useState(false);
  const [scanned, setScanned] = useState(false);
  const isFocused = useIsFocused();

  async function checkCameraPermission() {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        setHasPermission(true);
      } else {
        console.log('Camera permission denied');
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
        <Icon name="warning" size={25} color={Globalstyle.redColor} />
        <Gap width={20} />
        <Text style={{color: 'black', fontSize: 16}}>
          Izin Kamera Diperlukan
        </Text>
        <Gap width={20} />
        <TouchableOpacity>
          <View style={styles.viewModalHeader}>
            <Icon
              name="refresh"
              size={25}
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
    codeTypes: ['qr'],
    onCodeScanned: codes => {
      if (!scanned) {
        setScanned(true);
        onCodeRead(codes[0].value);
      }
    },
  });
  const onCodeRead = value => {
    if (value) {
      navigation.navigate('PickingList', {qrCode: value});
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
        <Camera
          style={StyleSheet.absoluteFill}
          device={device}
          isActive={isFocused}
          codeScanner={codeScanner}
          onError={error => console.log('Camera error:', error)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  viewModalPermission: {
    height: 80,
    width: '80%',
    backgroundColor: '#e8e8e8',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
  },
  viewLoadingModal: {
    backgroundColor: 'white',
    width: 200,
    height: 200,
    borderRadius: 50,
    justifyContent: 'center',
  },
  viewLoading: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
});
