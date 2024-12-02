import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import HeaderBar from '../components/HeaderBar/HeaderBar';
import PackingStats from '../components/PackingStats/PackingStats';
import KonsolidasiItemPacking from '../components/KonsolidasiItemPacking/KonsolidasiItemPacking';
import ModalKonsolidasi from '../components/ModalKonsolidasi/ModalKonsolidasi';
import DataKonsolidasiItem from '../components/DataKonsolidasiItem/DataKonsolidasiItem';
import BottomAction from '../components/BottomAction/BottomAction';

export default function Konsolidasi({navigation, route}) {
  const dataItems = route.params || {};
  // console.log('konsolidasi', JSON.stringify(data, null, 2));
  const [modalVisible, setModalVisible] = useState(false);

  const [data, setData] = useState(dataItems.data);

  // console.log('data baru', JSON.stringify(data, null, 2));

  const updateData = newData => {
    setData(newData);
  };

  // console.log('data', JSON.stringify(data, null, 2));

  return (
    <View style={{backgroundColor: 'white', flex: 1}}>
      <HeaderBar onPress={() => navigation.goBack()} />

      {/* pakcing stats */}
      <View style={{marginTop: 20, marginBottom: 9, marginHorizontal: 26}}>
        <PackingStats currentStep={3} />
      </View>

      {/* konsolidasi item */}
      <View style={{marginHorizontal: 16}}>
        <KonsolidasiItemPacking onPress={() => setModalVisible(true)} />
      </View>

      {/* modal konsolidasi item */}
      <View>
        <ModalKonsolidasi
          data={dataItems}
          visible={modalVisible}
          onPressVisible={() => setModalVisible(false)}
          konsolidasiData={updateData}
        />
      </View>

      {/* list konsolidasi item */}
      <View style={{marginHorizontal: 16, flex: 1}}>
        <DataKonsolidasiItem data={data} />
      </View>

      {/* Bottom Action */}
      <View style={{marginHorizontal: 16, marginVertical: 14}}>
        <BottomAction
          backBtn={true}
          textAction={'Confirm Data Packing'}
          onPressBackBtn={() => navigation.goBack()}
          onPress={() => navigation.navigate('ProcessPacking', {data: data})}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
