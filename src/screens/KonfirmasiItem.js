import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import HeaderBar from '../components/HeaderBar/HeaderBar';
import PackingStats from '../components/PackingStats/PackingStats';
import SearchBar from '../components/SearchBar/SearchBar';
import ModalFilter from '../components/ModalFilter/ModalFilter';
import IconFilter from '../components/IconFilter/IconFilter';
import Gap from '../components/Gap';
import DataKonfirmasiItem from '../components/DataKonfirmasiItem/DataKonfirmasiItem';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import BottomAction from '../components/BottomAction/BottomAction';
import ModalKonfirmasi from '../components/ModalKonfirmasi/ModalKonfirmasi';

export default function KonfirmasiItem({navigation, route}) {
  const {checkedItemsData} = route.params || [];
  const [updatedItems, setUpdatedItems] = useState(checkedItemsData);

  // console.log(
  //   'Received checkedItemsData in KonfirmasiItem:',
  //   JSON.stringify(checkedItemsData, null, 2),
  // );

  // console.log(
  //   'Received checkedItemsData in KonfirmasiItem:',
  //   JSON.stringify(updatedItems, null, 2),
  // );

  const handleUpdateQuantity = updatedItem => {
    setUpdatedItems(prevItems =>
      prevItems.map(item =>
        item.PickingListSysNo === updatedItem.PickingListSysNo
          ? updatedItem
          : item,
      ),
    );
  };

  const [modalFilter, setModalFilter] = useState(false);
  const [modalKonfirmasi, setModalKonfirmasi] = useState(false);

  return (
    <SafeAreaView style={{backgroundColor: 'white', flex: 1}}>
      <HeaderBar onPress={() => navigation.goBack()} />

      {/* pakcing stats */}
      <View
        style={{
          marginTop: wp(5),
          marginBottom: wp(3),
          marginHorizontal: wp(6.5),
        }}>
        <PackingStats currentStep={2} />
      </View>

      {/* serachbar */}
      <View
        style={{
          marginHorizontal: wp(4),
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        <View style={{flex: 1}}>
          <SearchBar />
        </View>
        <Gap width={wp(1.5)} />
        <View style={{marginLeft: wp(3), marginRight: wp(1)}}>
          <IconFilter onPress={() => setModalFilter(true)} />
        </View>
      </View>

      {/* modal filter */}
      <View>
        <ModalFilter
          visible={modalFilter}
          onPressVisible={() => setModalFilter(false)}
        />
      </View>

      {/* data konfirmasi Item */}
      <View style={{marginHorizontal: wp(4)}}>
        <DataKonfirmasiItem
          onUpdateQuantity={handleUpdateQuantity}
          data={checkedItemsData}
        />
      </View>

      {/* Bottom Action */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: hp(9),
          backgroundColor: 'white',
          paddingHorizontal: wp(4),
          paddingVertical: hp(1.5),
        }}>
        <BottomAction
          checkBox={false}
          textTotal={false}
          backBtn={true}
          onPressBackBtn={() => navigation.goBack()}
          onPress={() => {
            setModalKonfirmasi(true);
          }}
          textAction={'Next'}
          Arrow={true}
        />
      </View>

      {/* modal Konfirmasi */}
      <ModalKonfirmasi
        actionBtnTitle={'Ya, Konfirm'}
        message={
          'Apabila Anda Yakin Telah Mengambil Seluruh Item Yang Ada Pada Dokumen'
        }
        onPressConfirm={() => {
          navigation.navigate('Konsolidasi', {data: updatedItems});
        }}
        visible={modalKonfirmasi}
        onPressVisible={() => {
          setModalKonfirmasi(false);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
