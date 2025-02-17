import {
  KeyboardAvoidingView,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import HeaderBar from '../../components/HeaderBar/HeaderBar';
import PackingStats from '../../components/PackingStats/PackingStats';
import DataPacking from '../../components/DataPacking/DataPacking';
import BottomAction from '../../components/BottomAction/BottomAction';
import Globalstyle from '../../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function ProcessPacking({navigation, route}) {
  const {dataItems, dataPacking, pickingSummaryData} = route.params || {};

  // console.log('dataPacking', JSON.stringify(dataPacking, null, 2));
  // console.log('dataItem', JSON.stringify(dataItems, null, 2));
  // console.log(
  //   'pickingSummaryData',
  //   JSON.stringify(pickingSummaryData, null, 2),
  // );

  const [packingData, setPackingData] = useState(dataPacking || []);
  const [processPackingData, setProcessPackingData] = useState([]);

  // console.log('packingData', JSON.stringify(packingData, null, 2));
  // console.log(
  //   'processPackingData',
  //   JSON.stringify(processPackingData, null, 2),
  // );

  const completedData = packingData.map((packingGroup, index) => {
    const processData = processPackingData[index] || {};
    index;
    return {
      ...processData,
      ItemPacked: [...packingGroup],
    };
  });

  // console.log('completedData', JSON.stringify(completedData, null, 2));

  const handleDataUpdate = updatedData => {
    setProcessPackingData(updatedData);
  };

  const [isButtonDisabled, setIsButtonDisabled] = useState(true);

  // Function to validate data
  const validateData = () => {
    return completedData.every(item => {
      // Required fields that are always necessary
      const alwaysRequiredFields = [
        'NamaKontak',
        'NomorKontak',
        'AlamatPengiriman',
        'AlamatPengirim',
        'MetodePengiriman',
        'TanggalPengiriman',
      ];

      // Additional required fields for 'Delivery' method
      const conditionalFields =
        item.MetodePengiriman === 'Delivery' ? ['Expedisi', 'ETA'] : [];

      // Combine required fields
      const requiredFields = [...alwaysRequiredFields, ...conditionalFields];

      // Validasi semua field wajib
      const fieldsValid = requiredFields.every(
        field => item[field] && item[field].toString().trim() !== '',
      );

      // Tambahan validasi untuk NomorKontak: harus memiliki minimal 10 digit
      const phoneValid =
        item.NomorKontak && item.NomorKontak.toString().trim().length >= 10;

      return fieldsValid && phoneValid;
    });
  };

  // Update button state when data changes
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
