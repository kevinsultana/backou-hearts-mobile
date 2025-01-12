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
  const {dataItems, pickingSummaryData} = route.params || [];

  // console.log(
  //   'konsolidasi picking sumary data',
  //   JSON.stringify(pickingSummaryData, null, 2),
  // );

  // console.log('konsolidasi item data', JSON.stringify(dataItems, null, 2));

  // const formattedDataModalKonsolidasi = dataItems.map(item => ({
  //   ItemCode: item.ItemCode,
  //   ItemName: item.ItemName,
  //   LocationCode: item.LocationCode,
  //   WhCode: item.WhCode,
  //   DemandQty: item.DemandQty,
  //   SupplyQty: item.SupplyQty,
  //   PackingQty: item.PackingQty,
  //   ConfirmItemQty: item.ConfirmItemQty,
  // }));

  // console.log(
  //   'formatdata: ',
  //   JSON.stringify(formattedDataModalKonsolidasi, null, 2),
  // );

  const [modalVisible, setModalVisible] = useState(false);

  const [data, setData] = useState([]);

  const [finishedKonsolidasi, setfinishedKonsolidasi] = useState([]);

  // console.log('data baru', JSON.stringify(data, null, 2));
  // console.log('data baru', JSON.stringify(dataItems, null, 2));

  // console.log('data update konsolidasi', JSON.stringify(data, null, 2));
  // console.log('test data delete', JSON.stringify(data, null, 2));
  // console.log('test', JSON.stringify(pickingSummaryData, null, 2));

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
          konsolidasiData={data => setData(data)}
          finishedKonsolidasi={data => setfinishedKonsolidasi(data)}
        />
      </View>

      {/* list konsolidasi item */}
      <View style={{marginHorizontal: wp(4.5), flex: 1}}>
        <DataKonsolidasiItem data={data} />
      </View>

      {/* Bottom Action */}
      <View style={{marginHorizontal: wp(4), marginVertical: wp(3.5)}}>
        {data.length === 0 ? (
          <View />
        ) : (
          <BottomAction
            backBtn={true}
            textAction={'Confirm Data Packing'}
            onPressBackBtn={() => navigation.goBack()}
            disabled={finishedKonsolidasi.length > 0}
            onPress={() =>
              navigation.navigate('ProcessPacking', {
                dataPacking: data,
                dataItems: dataItems,
                pickingSummaryData: pickingSummaryData,
              })
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
