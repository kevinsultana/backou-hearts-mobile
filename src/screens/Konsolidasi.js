import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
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
  const {pickingListRegister, pickingSummaryData} = route.params || [];

  // console.log(
  //   'pickingListRegister',
  //   JSON.stringify(pickingListRegister, null, 2),
  // );

  // console.log('updateData', JSON.stringify(updateData, null, 2));

  const [modalVisible, setModalVisible] = useState(false);
  const [data, setData] = useState([]);
  const [finishedKonsolidasi, setfinishedKonsolidasi] = useState([]);
  // console.log(JSON.stringify(finishedKonsolidasi, null, 2));
  // console.log('data', JSON.stringify(data, null, 2));

  useEffect(() => {
    const modifiedData = pickingListRegister
      .filter(item => item.SetOrder === 'True')
      .map(item => ({...item, PackedQty: item.ConfirmItemQty}));

    const autoConsolidate = modifiedData.map(item => ({
      PickingListNo: item.PickingListDocNo,
      ItemName: item.ItemName,
      ItemCode: item.ItemCode,
      TotalPacked: item.PackedQty,
      SetOrder: item.SetOrder,
    }));

    const groupData = autoConsolidate.map(item => [item]);

    // console.log(JSON.stringify(groupData, null, 2));
    setData(groupData);
    setfinishedKonsolidasi(1);
  }, []);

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
        <KonsolidasiItemPacking
          disabled={
            pickingListRegister.filter(item => item.SetOrder !== 'True')
              .length === 0
          }
          onPress={() => setModalVisible(true)}
        />
      </View>

      {/* modal konsolidasi item */}
      <View>
        <ModalKonsolidasi
          data={pickingListRegister.filter(item => item.SetOrder !== 'True')}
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
        {data?.length === 0 ? (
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
                // dataItems: dataItems,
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
