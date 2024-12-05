import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import HeaderBar from '../components/HeaderBar/HeaderBar';
import PackingStats from '../components/PackingStats/PackingStats';
import DataPreviewPacking from '../components/DataPreviewPacking/DataPreviewPacking';
import Globalstyle from '../style/globalstyle';
import BottomAction from '../components/BottomAction/BottomAction';

export default function PreviewPacking({navigation, route}) {
  const dataItems = route.params || {};
  // console.log('preview PACKING DATA', JSON.stringify(dataItems.data, null, 2));

  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      <HeaderBar
        onPress={() => {
          navigation.goBack();
        }}
      />

      <View style={{marginTop: 20, marginBottom: 9, marginHorizontal: 26}}>
        <PackingStats currentStep={5} />
      </View>

      <View
        style={{
          margin: 16,
          marginTop: 20,
          backgroundColor: '#FFF0F1',
          padding: 10,
        }}>
        <Text
          style={{
            fontSize: 10,
            fontWeight: '400',
            color: Globalstyle.redColor,
          }}>
          Harap Periksa Semua Data Item Packing Dengan Benar. Selesaikan Proses
          Data Packing Sampai Akhir!{' '}
        </Text>
      </View>

      <View style={{marginHorizontal: 16, flex: 1}}>
        <DataPreviewPacking data={dataItems.data} />
      </View>

      <View style={{marginHorizontal: 16, marginVertical: 14}}>
        <BottomAction
          backBtn={true}
          textAction={'Preview QR Code'}
          onPressBackBtn={() => navigation.goBack()}
          onPress={() => {
            navigation.navigate('PreviewQRCode', {data: dataItems.data});
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
