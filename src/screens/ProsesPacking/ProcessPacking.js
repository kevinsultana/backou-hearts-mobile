import {
  KeyboardAvoidingView,
  SafeAreaView,
  StyleSheet,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import HeaderBar from '../../components/HeaderBar/HeaderBar';
import PackingStats from '../../components/PackingStats/PackingStats';
import DataPacking from '../../components/DataPacking/DataPacking';
import BottomAction from '../../components/BottomAction/BottomAction';
import Globalstyle from '../../style/globalstyle';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function ProcessPacking({navigation, route}) {
  const {dataItems, dataPacking, pickingSummaryData} = route.params || {};

  const [packingData, setPackingData] = useState(dataPacking || []);
  const [processPackingData, setProcessPackingData] = useState([]);

  const completedData = packingData.map((packingGroup, index) => {
    const processData = processPackingData[index] || {};
    index;
    return {
      ...processData,
      ItemPacked: [...packingGroup],
    };
  });

  const handleDataUpdate = updatedData => {
    setProcessPackingData(updatedData);
  };

  const [isButtonDisabled, setIsButtonDisabled] = useState(true);

  // Function to validate data
  const validateData = () => {
    return completedData.every(item => {
      const alwaysRequiredFields = [
        'NamaKontak',
        'NomorKontak',
        'AlamatPengiriman',
        'AlamatPengirim',
        'MetodePengiriman',
        'TanggalPengiriman',
      ];

      const conditionalFields =
        item.MetodePengiriman === 'Delivery' ? ['Expedisi', 'ETA'] : [];

      const requiredFields = [...alwaysRequiredFields, ...conditionalFields];

      const fieldsValid = requiredFields.every(
        field => item[field] && item[field].toString().trim() !== '',
      );

      const phoneValid =
        item.NomorKontak && item.NomorKontak.toString().trim().length >= 10;

      return fieldsValid && phoneValid;
    });
  };

  useEffect(() => {
    setIsButtonDisabled(!validateData());
  }, [completedData]);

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
          pickingSummaryData={pickingSummaryData}
        />
      </View>

      {/* Bottom Action */}
      <KeyboardAvoidingView behavior="padding">
        <View style={{marginHorizontal: wp(4), marginVertical: wp(3.5)}}>
          <BottomAction
            disabled={isButtonDisabled}
            backBtn={true}
            textAction={'Preview Data'}
            onPressBackBtn={() => navigation.goBack()}
            onPress={() => {
              navigation.navigate('PreviewPacking', {
                processPackingData: processPackingData,
                dataItems: dataItems,
                pickingSummaryData: pickingSummaryData,
                dataPacking: dataPacking,
                completedData: completedData,
              });
            }}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
