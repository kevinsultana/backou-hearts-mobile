import {Pressable, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import Globalstyle from '../../style/globalstyle';
import HeaderBar from '../../components/HeaderBar/HeaderBar';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import TopTabNav from '../../components/ItemLocation/TopTabNav';
import Dashboard from './Dashboard/Dashboard';
import LocationMaintenance from './LocationMaintenance/LocationMaintenance';
import ModalKonfirmasi from '../../components/ItemLocation/LocationMaintenance/ModalKonfirmasi';

export default function ItemLocationMaintenance({navigation}) {
  const [selectedMenuTab, setSelectedMenuTab] = useState(
    'Location Maintenance',
  );
  const [showModalKonfirmasi, setShowModalKonfirmasi] = useState(false);
  const [dataUbah, setDataUbah] = useState({});
  // console.log(JSON.stringify(dataUbah[0], null, 2));

  const handleLihatAction = item => {
    if (item.item.Status === 'Label Diunduh') {
      navigation.navigate('PreviewPrinter', {
        selectedOption: 'Semua Label',
        selectedData: [item.item],
      });
    } else {
      navigation.navigate('LihatDetailItem', {item: item.item});
    }
  };

  const handleUbahAction = item => {
    setDataUbah(item.item);
    setShowModalKonfirmasi(true);
  };

  const handleModalAction = () => {
    setShowModalKonfirmasi(false);
    if (dataUbah.ItemName === '') {
      // console.log('kosong');
      navigation.navigate('UbahTambahanItem', {item: dataUbah});
    } else if (dataUbah.ItemName !== '' && dataUbah.QtyOnHand === '.00') {
      // console.log('ada tapi nol');
      navigation.navigate('UbahPindahItem', {item: dataUbah});
    } else if (dataUbah.ItemName !== '' && dataUbah.QtyOnHand !== '.00') {
      // console.log('Pindahkan item di lokasi ini');
      navigation.navigate('UbahPindahItem', {item: dataUbah});
    }
  };
  return (
    <SafeAreaView style={Globalstyle.safeAreaViewBackground}>
      {/* header */}
      <HeaderBar
        onPress={() => navigation.goBack()}
        title={'Item Location Maintenance'}
        printerVisible={selectedMenuTab === 'Dashboard' ? false : true}
        onPressPrinter={() => navigation.navigate('PrinterSelection')}
      />
      {/* top tabbar nav */}
      <TopTabNav
        selectedMenuTab={selectedMenuTab}
        onPress={value => setSelectedMenuTab(value)}
      />
      {/* detail */}

      <View
        style={{
          display: selectedMenuTab === 'Dashboard' ? 'flex' : 'none',
          flex: 1,
        }}>
        <Dashboard
          onPressNavigate={() => navigation.navigate('ItemLocation')}
        />
      </View>
      <View
        style={{
          display: selectedMenuTab === 'Location Maintenance' ? 'flex' : 'none',
          flex: 1,
        }}>
        <LocationMaintenance
          onPressLihatAction={handleLihatAction}
          onPressUbahAction={handleUbahAction}
        />
      </View>
      <ModalKonfirmasi
        visible={showModalKonfirmasi}
        onRequestClose={() => setShowModalKonfirmasi(false)}
        onPressAction={handleModalAction}
        text={
          dataUbah.ItemName === ''
            ? 'Apakah anda ingin menambahkan Item pada lokasi ini?'
            : 'Apakah anda ingin memindahkan Item ke lokasi lain?'
        }
        actionBtnTitle="Ya, Lanjut"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
