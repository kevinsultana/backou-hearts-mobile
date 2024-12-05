import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import HeaderBar from '../components/HeaderBar/HeaderBar';
import PackingStats from '../components/PackingStats/PackingStats';
import DataPreviewPacking from '../components/DataPreviewPacking/DataPreviewPacking';
import Globalstyle from '../style/globalstyle';
import BottomAction from '../components/BottomAction/BottomAction';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function PreviewPacking({navigation, route}) {
  const dataItems = route.params || {};
  // console.log('preview PACKING DATA', JSON.stringify(dataItems.data, null, 2));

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
        <DataPreviewPacking data={dataItems.data} />
      </View>

      <View style={{marginHorizontal: wp(4), marginVertical: wp(3.5)}}>
        <BottomAction
          backBtn={true}
          textAction={'Preview QR Code'}
          onPressBackBtn={() => navigation.goBack()}
          onPress={() => {
            navigation.navigate('PreviewQRCode', {data: dataItems.data});
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
