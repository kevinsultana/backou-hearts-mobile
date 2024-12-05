import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import HeaderBar from '../components/HeaderBar/HeaderBar';
import PackingStats from '../components/PackingStats/PackingStats';
import KonsolidasiItemPacking from '../components/KonsolidasiItemPacking/KonsolidasiItemPacking';
import ModalKonsolidasi from '../components/ModalKonsolidasi/ModalKonsolidasi';
import DataKonsolidasiItem from '../components/DataKonsolidasiItem/DataKonsolidasiItem';
import BottomAction from '../components/BottomAction/BottomAction';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Globalstyle from '../style/globalstyle';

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
    <SafeAreaView style={{backgroundColor: Globalstyle.whiteColor, flex: 1}}>
      <HeaderBar onPress={() => navigation.goBack()} />

      {/* pakcing stats */}
      <View
        style={{
          marginTop: wp(5),
          marginBottom: wp(2),
          marginHorizontal: wp(6),
        }}>
        <PackingStats currentStep={3} />
      </View>

      {/* konsolidasi item */}
      <View style={{marginHorizontal: wp(4.5)}}>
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
      <View style={{marginHorizontal: wp(4.5), flex: 1}}>
        <DataKonsolidasiItem data={data} />
      </View>

      {/* Bottom Action */}
      <View style={{marginHorizontal: wp(4), marginVertical: wp(3.5)}}>
        <BottomAction
          backBtn={true}
          textAction={'Confirm Data Packing'}
          onPressBackBtn={() => navigation.goBack()}
          onPress={() => navigation.navigate('ProcessPacking', {data: data})}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
