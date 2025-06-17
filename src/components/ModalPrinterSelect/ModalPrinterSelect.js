import {
  ActivityIndicator,
  Button,
  DeviceEventEmitter,
  NativeEventEmitter,
  PermissionsAndroid,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
  SafeAreaView,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import HeaderBar from '../HeaderBar/HeaderBar';
import {BluetoothManager} from 'react-native-bluetooth-escpos-printer';
import {PERMISSIONS, requestMultiple, RESULTS} from 'react-native-permissions';
import PrinterItemList from '../PrinterItemList/PrinterItemList';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  widthPercentageToDP,
  heightPercentageToDP,
} from 'react-native-responsive-screen';
import Gap from '../Gap';
import Globalstyle from '../../style/globalstyle';
import BottomAction from '../BottomAction/BottomAction';
import {useFocusEffect} from '@react-navigation/native';

export default function ModalPrinterSelect({
  modalVisible,
  onPressVisible,
  onPress,
  connectionStatus,
}) {
  const [pairedDevices, setPairedDevices] = useState([]);
  const [foundDs, setFoundDs] = useState([]);
  const [bleOpend, setBleOpend] = useState(false);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [boundAddress, setBoundAddress] = useState('');

  const wp = widthPercentageToDP;
  const hp = heightPercentageToDP;

  // console.log('pairedDevices', JSON.stringify(pairedDevices, null, 2));
  // console.log('foundDs', JSON.stringify(foundDs, null, 2));
  // console.log('bleOpend', bleOpend);
  // console.log(name);
  // console.log(boundAddress);

  useEffect(() => {
    if (connectionStatus) {
      connectionStatus(boundAddress.length > 0);
    }
  }, [boundAddress, connectionStatus]);

  useFocusEffect(
    useCallback(() => {
      if (modalVisible) {
        scanDevices();
      }
    }, [modalVisible]),
  );

  useEffect(() => {
    BluetoothManager.isBluetoothEnabled().then(
      enabled => {
        setBleOpend(Boolean(enabled));
        setLoading(false);
      },
      err => {
        err;
      },
    );

    if (Platform.OS === 'ios') {
      let bluetoothManagerEmitter = new NativeEventEmitter(BluetoothManager);
      bluetoothManagerEmitter.addListener(
        BluetoothManager.EVENT_DEVICE_ALREADY_PAIRED,
        rsp => {
          deviceAlreadPaired(rsp);
        },
      );
      bluetoothManagerEmitter.addListener(
        BluetoothManager.EVENT_DEVICE_FOUND,
        rsp => {
          deviceFoundEvent(rsp);
        },
      );
      bluetoothManagerEmitter.addListener(
        BluetoothManager.EVENT_CONNECTION_LOST,
        () => {
          setName('');
          setBoundAddress('');
        },
      );
    } else if (Platform.OS === 'android') {
      DeviceEventEmitter.addListener(
        BluetoothManager.EVENT_DEVICE_ALREADY_PAIRED,
        rsp => {
          deviceAlreadPaired(rsp);
        },
      );
      DeviceEventEmitter.addListener(
        BluetoothManager.EVENT_DEVICE_FOUND,
        rsp => {
          deviceFoundEvent(rsp);
        },
      );
      DeviceEventEmitter.addListener(
        BluetoothManager.EVENT_CONNECTION_LOST,
        () => {
          setName('');
          setBoundAddress('');
        },
      );
      DeviceEventEmitter.addListener(
        BluetoothManager.EVENT_BLUETOOTH_NOT_SUPPORT,
        () => {
          ToastAndroid.show(
            'Device Not Support Bluetooth !',
            ToastAndroid.LONG,
          );
        },
      );
    }
    if (pairedDevices.length < 1) {
      scan();
    }
  }, [
    boundAddress,
    deviceAlreadPaired,
    deviceFoundEvent,
    pairedDevices,
    scan,
    bleOpend,
    modalVisible,
  ]);

  const deviceAlreadPaired = useCallback(
    rsp => {
      var ds = null;
      if (typeof rsp.devices === 'object') {
        ds = rsp.devices;
      } else {
        try {
          ds = JSON.parse(rsp.devices);
        } catch (e) {}
      }
      if (ds && ds.length) {
        let pared = pairedDevices;
        if (pared.length < 1) {
          pared = pared.concat(ds || []);
        }
        setPairedDevices(pared);
      }
    },
    [pairedDevices],
  );

  const deviceFoundEvent = useCallback(
    rsp => {
      var r = null;
      try {
        if (typeof rsp.device === 'object') {
          r = rsp.device;
        } else {
          r = JSON.parse(rsp.device);
        }
      } catch (e) {
        // ignore error
      }

      if (r) {
        let found = foundDs || [];
        if (found.findIndex) {
          let duplicated = found.findIndex(function (x) {
            return x.address == r.address;
          });
          if (duplicated == -1) {
            found.push(r);
            setFoundDs(found);
          }
        }
      }
    },
    [foundDs],
  );

  const scan = useCallback(() => {
    if (Platform.OS === 'android') {
      try {
        async function blueTooth() {
          const permissions = {
            title: 'My Hino meminta izin untuk mengakses bluetooth',
            message:
              'My Hino memerlukan akses ke bluetooth untuk proses koneksi ke bluetooth printer',
            buttonNeutral: 'Lain Waktu',
            buttonNegative: 'Tidak',
            buttonPositive: 'Boleh',
          };

          const bluetoothConnectGranted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
            permissions,
          );
          if (bluetoothConnectGranted === PermissionsAndroid.RESULTS.GRANTED) {
            const bluetoothScanGranted = await PermissionsAndroid.request(
              PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
              permissions,
            );
            if (bluetoothScanGranted === PermissionsAndroid.RESULTS.GRANTED) {
              scanDevices();
            }
          } else {
            // ignore akses ditolak
          }
        }
        blueTooth();
      } catch (err) {
        console.warn(err);
      }
    } else {
      // For iOS, handle scanning logic here
      scanDevices();
    }
  }, [scanDevices]);

  const connect = row => {
    setLoading(true);
    BluetoothManager.connect(row.address).then(
      s => {
        setLoading(false);
        setBoundAddress(row.address);
        setName(row.name || 'UNKNOWN');
      },
      e => {
        setLoading(false);
        alert(e);
      },
    );
  };

  const unPair = address => {
    setLoading(true);
    BluetoothManager.connect(address).then(
      s => {
        setLoading(false);
        setBoundAddress('');
        setName('');
      },
      e => {
        setLoading(false);
        alert(e);
      },
    );
  };

  const scanDevices = useCallback(() => {
    setLoading(true);
    BluetoothManager.scanDevices().then(
      s => {
        // const pairedDevices = s.paired;
        var found = s.found;
        try {
          found = JSON.parse(found); //@FIX_it: the parse action too weired..
        } catch (e) {
          //ignore
        }
        var fds = foundDs;
        if (found && found.length) {
          fds = found;
        }
        setFoundDs(fds);
        setLoading(false);
      },
      er => {
        setLoading(false);
        // ignore
      },
    );
  }, [foundDs]);

  return (
    <Modal
      animationType="slide"
      transparent={false}
      visible={modalVisible}
      onRequestClose={onPressVisible}>
      <SafeAreaView style={{flex: 1}}>
        <HeaderBar onPress={() => onPressVisible()} />
        <View style={{flex: 1, paddingTop: wp(5), paddingHorizontal: wp(4)}}>
          <Text style={[styles.textHeader, {fontSize: wp(4)}]}>Bluetooth</Text>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: wp(3),
            }}>
            <Icon name="bluetooth" size={wp(6)} color="#5DADEC" />
            <Gap width={wp(2.5)} />
            <Text
              style={{
                color: 'black',
                fontSize: wp(3.5),
                fontFamily: 'Roboto',
                fontWeight: '400',
              }}>
              Status Bluetooth
            </Text>
            <View style={{flex: 1, alignItems: 'flex-end'}}>
              <Text
                style={{
                  backgroundColor: bleOpend ? '#47BF34' : '#A8A9AA',
                  padding: wp(2),
                  borderRadius: wp(1),
                  color: 'white',
                  paddingHorizontal: wp(3.5),
                  textAlign: 'center',
                }}>
                Bluetooth {bleOpend ? 'Aktif' : 'Non Aktif'}
              </Text>
            </View>
          </View>
          {!bleOpend && (
            <Text
              style={{
                textAlign: 'center',
                fontSize: wp(4),
                color: '#FFC806',
                marginBottom: wp(5),
              }}>
              Mohon aktifkan bluetooth anda
            </Text>
          )}
          <Text style={[styles.textHeader, {fontSize: wp(4)}]}>
            Printer yang terhubung ke aplikasi:
          </Text>
          {boundAddress.length > 0 && (
            <PrinterItemList
              label={name}
              value={boundAddress}
              onPress={() => unPair(boundAddress)}
              actionText="Putus"
              color="#E9493F"
            />
          )}
          {boundAddress.length < 1 && (
            <Text
              style={{
                textAlign: 'center',
                fontSize: wp(4),
                color: '#E9493F',
                marginVertical: wp(5),
              }}>
              Belum ada printer yang terhubung
            </Text>
          )}
          <Text style={[styles.textHeader, {fontSize: wp(4)}]}>
            Perangkat Bluetooth yang tersedia:
          </Text>
          {loading ? (
            <View>
              <ActivityIndicator
                color={Globalstyle.redColor}
                size="large"
                animating={true}
              />
            </View>
          ) : null}

          <ScrollView
            style={{marginTop: hp(2)}}
            showsVerticalScrollIndicator={false}>
            {pairedDevices.map((item, index) => {
              return (
                <PrinterItemList
                  key={index}
                  onPress={() => connect(item)}
                  label={item.name}
                  value={item.address}
                  connected={item.address === boundAddress}
                  actionText="Connect"
                  color={Globalstyle.redColor}
                />
              );
            })}
            {foundDs.map((item, index) => {
              return (
                <PrinterItemList
                  key={index}
                  onPress={() => connect(item)}
                  label={item.name}
                  value={item.address}
                  connected={item.address === boundAddress}
                  actionText="Connect"
                  color={Globalstyle.redColor}
                />
              );
            })}
            <Gap height={hp(2)} />
          </ScrollView>
        </View>
        <View
          style={{
            marginHorizontal: wp(4),
            marginVertical: wp(3.5),
          }}>
          <BottomAction
            backBtn={true}
            backBtnTitle="Batal"
            textAction={'Print QR Label'}
            onPressBackBtn={onPressVisible}
            disabled={boundAddress.length < 1}
            onPress={onPress}
          />
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  textHeader: {
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: 'black',
  },
});
