import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import HeaderBar from '../../components/HeaderBar/HeaderBar';
import PackingStats from '../../components/PackingStats/PackingStats';
import DataPreviewPacking from '../../components/DataPreviewPacking/DataPreviewPacking';
import Globalstyle from '../../style/globalstyle';
import BottomAction from '../../components/BottomAction/BottomAction';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function PreviewPacking({navigation, route}) {
  const {
    processPackingData,
    dataItems,
    pickingSummaryData,
    dataPacking,
    completedData,
  } = route.params || {};
  // console.log(
  //   'processPackingData',
  //   JSON.stringify(processPackingData, null, 2),
  // );
  // console.log('dataItems', JSON.stringify(dataItems, null, 2));
  // console.log(
  //   'pickingSummaryData',
  //   JSON.stringify(pickingSummaryData, null, 2),
  // );
  //
  // console.log(
  //   'dataPacking',
  //   JSON.stringify(dataPacking, null, 2),
  // );
  // console.log('completedData', JSON.stringify(completedData, null, 2));
  // const [editCompletedData, setEditCompletedData] = useState(completedData);
  // console.log('editCompletedData', JSON.stringify(editCompletedData, null, 2));
  // const handleDataEdit = data => {
  //   console.log('handle edit', JSON.stringify(data, null, 2));
  // };

  const [editedCompletedData, setEditedCompletedData] = useState(completedData);

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: Globalstyle.whiteColor}}>
      <HeaderBar
        onPress={() => {
          navigation.goBack();
        }}
      />

      <View
        style={{
          marginTop: wp(5),
          marginBottom: wp(2),
          marginHorizontal: wp(6.5),
        }}>
        <PackingStats currentStep={5} />
      </View>

      <View
        style={{
          margin: wp(4),
          marginTop: wp(3),
          backgroundColor: Globalstyle.redColorBG,
          padding: wp(2.5),
        }}>
        <Text
          style={{
            fontSize: wp(2.5),
            fontWeight: '400',
            fontFamily: 'Roboto',
            color: Globalstyle.redColor,
          }}>
          Harap Periksa Semua Data Item Packing Dengan Benar. Selesaikan Proses
          Data Packing Sampai Akhir!{' '}
        </Text>
      </View>

      <View style={{marginHorizontal: wp(4), flex: 1}}>
        <DataPreviewPacking
          processPackingData={completedData}
          pickingSummaryData={pickingSummaryData}
          dataPacking={dataPacking}
          handleDataEdit={updatedData => setEditedCompletedData(updatedData)}
        />
      </View>

      <View style={{marginHorizontal: wp(4), marginVertical: wp(3.5)}}>
        <BottomAction
          backBtn={true}
          textAction={'Preview QR Code'}
          onPressBackBtn={() => navigation.goBack()}
          onPress={() => {
            navigation.navigate('PreviewQRCode', {
              processPackingData: processPackingData,
              dataItems: dataItems,
              pickingSummaryData: pickingSummaryData,
              dataPacking: dataPacking,
              completedData: editedCompletedData,
            });
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
