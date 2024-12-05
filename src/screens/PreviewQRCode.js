import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import HeaderBar from '../components/HeaderBar/HeaderBar';
import PackingStats from '../components/PackingStats/PackingStats';
import BottomAction from '../components/BottomAction/BottomAction';
import PrintLabelItem from '../components/PrintLabelItem.js/PrintLabelItem';
import LabelPreview from '../components/LabelPreview/LabelPreview';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Globalstyle from '../style/globalstyle';

export default function PreviewQRCode({navigation, route}) {
  const dataItems = route.params || [];
  // console.log('previewQRCODE', JSON.stringify(dataItems.data, null, 2));

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: Globalstyle.whiteColor}}>
      <HeaderBar onPress={() => navigation.goBack()} />

      <View
        style={{
          marginTop: wp(5),
          marginBottom: wp(2),
          marginHorizontal: wp(6.5),
        }}>
        <PackingStats currentStep={5} />
      </View>

      <View style={{flex: 1, marginHorizontal: wp(4)}}>
        {/* <PrintLabelItem /> */}
        <LabelPreview data={dataItems.data} />
      </View>

      <View style={{marginHorizontal: wp(4), marginVertical: wp(3.5)}}>
        <BottomAction
          backBtn={true}
          textAction={'Submit'}
          onPressBackBtn={() => navigation.goBack()}
          onPress={() => {
            // navigation.navigate('PreviewQRCode', {data: dataItems.data});
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
