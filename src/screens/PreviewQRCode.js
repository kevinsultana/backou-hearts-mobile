import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import HeaderBar from '../components/HeaderBar/HeaderBar';
import PackingStats from '../components/PackingStats/PackingStats';
import BottomAction from '../components/BottomAction/BottomAction';
import PrintLabelItem from '../components/PrintLabelItem.js/PrintLabelItem';
import LabelPreview from '../components/LabelPreview/LabelPreview';

export default function PreviewQRCode({navigation, route}) {
  const dataItems = route.params || [];
  // console.log('previewQRCODE', JSON.stringify(dataItems.data, null, 2));

  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      <HeaderBar onPress={() => navigation.goBack()} />

      <View style={{marginTop: 20, marginBottom: 9, marginHorizontal: 26}}>
        <PackingStats currentStep={5} />
      </View>

      <View style={{flex: 1, marginHorizontal: 16}}>
        {/* <PrintLabelItem /> */}
        <LabelPreview data={dataItems.data} />
      </View>

      <View style={{marginHorizontal: 16, marginVertical: 14}}>
        <BottomAction
          backBtn={true}
          textAction={'Submit'}
          onPressBackBtn={() => navigation.goBack()}
          onPress={() => {
            // navigation.navigate('PreviewQRCode', {data: dataItems.data});
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
