import {
  KeyboardAvoidingView,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useState} from 'react';
import HeaderBar from '../components/HeaderBar/HeaderBar';
import PackingStats from '../components/PackingStats/PackingStats';
import DataPacking from '../components/DataPacking/DataPacking';
import BottomAction from '../components/BottomAction/BottomAction';
import Globalstyle from '../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function ProcessPacking({navigation, route}) {
  const dataItems = route.params || {};

  // console.log('dataItems', JSON.stringify(dataItems.data, null, 2));

  const [packingData, setPackingData] = useState(dataItems.data || []);
  const [processPackingData, setProcessPackingData] = useState([
    dataItems.data,
  ]);

  // console.log('processpacking', JSON.stringify(processPackingData, null, 2));

  const completedData = packingData.map(item => ({
    ...item,
    ...processPackingData,
  }));

  // console.log('completedData', JSON.stringify(completedData, null, 2));

  const handleDataUpdate = updatedData => {
    setProcessPackingData(updatedData);
  };
  return (
    <SafeAreaView style={{backgroundColor: Globalstyle.whiteColor, flex: 1}}>
      <HeaderBar onPress={() => navigation.goBack()} />

      <View
        style={{
          marginTop: wp(5),
          marginBottom: wp(2),
          marginHorizontal: wp(6.5),
        }}>
        <PackingStats currentStep={4} />
      </View>

      <View style={{marginHorizontal: wp(4), flex: 1}}>
        <DataPacking
          dataPackingItem={packingData}
          onDataUpdate={handleDataUpdate}
        />
      </View>

      {/* Bottom Action */}
      <KeyboardAvoidingView behavior="padding">
        <View style={{marginHorizontal: wp(4), marginVertical: wp(3.5)}}>
          <BottomAction
            backBtn={true}
            textAction={'Preview Data'}
            onPressBackBtn={() => navigation.goBack()}
            onPress={() => {
              navigation.navigate('PreviewPacking', {data: completedData});
            }}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
