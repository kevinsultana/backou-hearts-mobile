import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import FormInputPacking from '../FormInputPacking/FormInputPacking';
import Globalstyle from '../../style/globalstyle';
import {Dropdown} from 'react-native-element-dropdown';
import Gap from '../Gap';
import EncryptedStorage from 'react-native-encrypted-storage';
import {isAxiosError} from 'axios';
import BaseApi from '../../API/BaseApi';

export default function ModalEditData({visible, onRequestClose, data, onSave}) {
  const [localData, setLocalData] = useState(data); // State untuk menyimpan data sementara
  const [expedisi, setExpedisi] = useState([]);
  const [isDisabled, setIsDisabled] = useState(true);

  // console.log(JSON.stringify(localData, null, 2));

  useEffect(() => {
    validateForm(); // Jalankan validasi setiap kali `localData` berubah
  }, [localData]);

  // const getExpedisi = async () => {
  //   try {
  //     const response = await APIURL.post(
  //       '/expeditionmaster/list',
  //       {
  //         CompanyCode: '102041000',
  //         ExpeditionCode: '',
  //         UserInfo: [
  //           {
  //             LoginID: '38834',
  //             Password: 'password1',
  //           },
  //         ],
  //       },
  //       {
  //         headers: APIHeaders.APIHeaders.expeditionMaster,
  //       },
  //     );
  //     const fetchedData = response.data.GetExpeditionMasterResult;
  //     setExpedisi(fetchedData);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  const getExpedisi = async () => {
    try {
      const userToken = await EncryptedStorage.getItem('token');
      const token = JSON.parse(userToken);
      const response = await BaseApi.post(
        '/expedition-master',
        {},
        {headers: {Authorization: `Bearer ${token.accessToken}`}},
      );
      const fetchedData = response.data.GetExpeditionMasterResult;
      setExpedisi(fetchedData);
    } catch (error) {
      if (isAxiosError(error)) {
        console.log(error.response.data);
      }
    }
  };

  useEffect(() => {
    getExpedisi();
  }, []);

  useEffect(() => {
    setLocalData(data); // Reset local data saat data berubah
  }, [data]);

  const metodePengiriman = [
    {label: 'Delivery', value: 'Delivery'},
    {label: 'Self Pick Up', value: 'Self Pick Up'},
  ];

  const handleInputChange = (key, value) => {
    setLocalData(prevState => ({...prevState, [key]: value}));
  };

  const handleMetodePengirimanChange = value => {
    // Reset data jika metode pengiriman adalah Pickup
    if (value === 'Self Pick Up') {
      setLocalData(prevState => ({
        ...prevState,
        Expedisi: '',
        ExpedisiCode: '',
        ETA: '',
      }));
    }
    handleInputChange('MetodePengiriman', value);
  };

  const validateForm = () => {
    const isSelfPickUp = localData.MetodePengiriman === 'Self Pick Up';
    const isDelivery = localData.MetodePengiriman === 'Delivery';

    if (
      !localData.NomorKontak.trim() ||
      localData.NomorKontak.trim().length < 10
    ) {
      setIsDisabled(true);
      return;
    }

    if (
      (isSelfPickUp &&
        (!localData.NamaKontak.trim() ||
          !localData.NomorKontak.trim() ||
          !localData.AlamatPengiriman.trim())) ||
      (isDelivery &&
        (!localData.Expedisi.trim() ||
          !localData.NamaKontak.trim() ||
          !localData.NomorKontak.trim() ||
          !localData.AlamatPengiriman.trim() ||
          !localData.ETA.trim()))
    ) {
      setIsDisabled(true);
    } else {
      setIsDisabled(false);
    }
  };

  const handleSave = () => {
    onSave(localData);
    onRequestClose();
  };

  const handleBeratChange = value => {
    let sanitizedValue = value.replace(/[^0-9.]/g, '');

    if (sanitizedValue === '.') {
      sanitizedValue = '0.';
    }

    // Jika user hanya memasukkan ".5", ubah menjadi "0.5"
    if (sanitizedValue.startsWith('.') && sanitizedValue.length > 1) {
      sanitizedValue = '0' + sanitizedValue;
    }

    // Pastikan hanya ada satu titik desimal
    const parts = sanitizedValue.split('.');
    if (parts.length > 2) {
      sanitizedValue = parts[0] + '.' + parts[1]; // Buang titik tambahan
    }

    // Batasi maksimal 2 angka di belakang koma
    if (sanitizedValue.includes('.')) {
      const [integerPart, decimalPart] = sanitizedValue.split('.');
      sanitizedValue = integerPart + '.' + decimalPart.slice(0, 2);
    }

    handleInputChange('Berat', sanitizedValue);
  };

  return (
    <Modal visible={visible} transparent onRequestClose={onRequestClose}>
      <Pressable style={styles.overlay} />
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <Text style={styles.text14700}>Edit Informasi Data</Text>
            <Icon
              name="close"
              size={wp(6)}
              color="black"
              onPress={onRequestClose}
            />
          </View>
          <ScrollView
            style={{maxHeight: wp(85)}}
            showsVerticalScrollIndicator={false}>
            <View style={{marginVertical: wp(4)}}>
              <View style={{flexDirection: 'row'}}>
                <Text style={styles.text12400}>Metode Pengiriman</Text>
                <Text style={{color: 'red', marginLeft: wp(1)}}>*</Text>
              </View>
              <Dropdown
                style={styles.dropdown}
                itemTextStyle={styles.text12400}
                selectedTextStyle={styles.text12400}
                placeholderStyle={styles.text12400}
                placeholder="Pilih Pengiriman"
                data={metodePengiriman}
                labelField="label"
                valueField="value"
                value={localData.MetodePengiriman}
                onChange={item => handleMetodePengirimanChange(item.value)}
              />

              {localData.MetodePengiriman !== 'Self Pick Up' && (
                <>
                  <View style={{flexDirection: 'row'}}>
                    <Text style={styles.text12400}>Ekspedisi</Text>
                    <Text style={{color: 'red', marginLeft: wp(1)}}>*</Text>
                  </View>

                  <Dropdown
                    style={[styles.dropdown, {width: wp(50)}]}
                    itemTextStyle={styles.text12400}
                    selectedTextStyle={styles.text12400}
                    search
                    searchPlaceholder="Pilih Ekspedisi"
                    searchPlaceholderTextColor={
                      Globalstyle.placeholderTextColor
                    }
                    inputSearchStyle={{
                      backgroundColor: Globalstyle.lightWhiteColor,
                      color: 'black',
                      fontSize: wp(3),
                    }}
                    placeholderStyle={styles.text12400}
                    placeholder={
                      expedisi.length === 0 ? 'Loading...' : 'Pilih Expedisi'
                    }
                    data={expedisi.map(item => ({
                      label: item.ExpeditionName,
                      value: item.ExpeditionCode,
                    }))}
                    labelField="label"
                    valueField="value"
                    value={localData.ExpedisiCode}
                    onChange={item => {
                      handleInputChange('Expedisi', item.label);
                      handleInputChange('ExpedisiCode', item.value);
                    }}
                  />
                </>
              )}

              <FormInputPacking
                title="Nama Kontak"
                value={localData.NamaKontak}
                autoCapitalize="words"
                onChangeText={value => {
                  const onlyLetters = value.replace(/[^a-zA-Z\s]/g, '');
                  if (onlyLetters.length > 30) {
                    Alert.alert(
                      'Error',
                      'Nama Kontak tidak boleh lebih dari 30 karakter',
                    );
                    // Toast.show({
                    //   type: 'error',
                    //   text1: 'Nama Kontak tidak boleh lebih dari 30 karakter',

                    // });
                  }
                  const limitedValue = onlyLetters.slice(0, 30);
                  handleInputChange('NamaKontak', limitedValue);
                }}
                required={true}
              />
              <Gap height={wp(2)} />
              <FormInputPacking
                title="Nomor Kontak"
                keyboardType="phone-pad"
                value={localData.NomorKontak}
                onChangeText={value => {
                  const onlyNumbers = value.replace(/\D/g, '');
                  if (onlyNumbers.length >= 2 && !/^08/.test(onlyNumbers)) {
                    Alert.alert(
                      'Error',
                      'Nomor Kontak harus dimulai dengan 08',
                    );

                    return;
                  }
                  if (onlyNumbers.length > 13) {
                    Alert.alert(
                      'Error',
                      'Nomor Kontak tidak boleh lebih dari 13 karakter',
                    );
                  }
                  const limitedValue = onlyNumbers.slice(0, 13);
                  handleInputChange('NomorKontak', limitedValue);
                }}
                required={true}
                borderColor={
                  localData.NomorKontak.length < 10
                    ? Globalstyle.redColor
                    : Globalstyle.placeholderTextColor
                }
              />
              <Gap height={wp(2)} />

              <FormInputPacking
                title="Alamat Pengiriman"
                value={localData.AlamatPengiriman}
                onChangeText={value =>
                  handleInputChange('AlamatPengiriman', value)
                }
                required={true}
              />
              <Gap height={wp(2)} />

              <FormInputPacking
                title="Berat (Kg)"
                value={localData.Berat}
                keyboardType="numeric"
                placeholder="0.00"
                placeholderTextColor={Globalstyle.blackColor}
                onChangeText={value => handleBeratChange(value)}
                required={false}
              />

              {localData.MetodePengiriman !== 'Self Pick Up' && (
                <>
                  <Gap height={wp(2)} />
                  <FormInputPacking
                    title="Estimasi Tiba (Hari)"
                    keyboardType="numeric"
                    value={localData.ETA}
                    onChangeText={value => {
                      const numericValue = value.replace(/[^0-9]/g, '');
                      handleInputChange('ETA', numericValue);
                    }}
                    required={true}
                  />
                </>
              )}

              <Gap height={wp(2)} />

              <FormInputPacking
                title="Keterangan"
                value={localData.Keterangan}
                onChangeText={value => handleInputChange('Keterangan', value)}
                required={false}
              />
              <Gap height={wp(2)} />
            </View>
          </ScrollView>
          <TouchableOpacity
            style={[
              styles.button,
              {backgroundColor: isDisabled ? 'gray' : Globalstyle.redColor},
            ]}
            onPress={handleSave}
            disabled={isDisabled}>
            <View>
              <Text style={styles.textSimpan}>Simpan</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  textSimpan: {
    fontSize: wp(3.5),
    fontWeight: '700',
    color: Globalstyle.whiteColor,
    fontFamily: 'Roboto',
  },
  button: {
    backgroundColor: Globalstyle.redColor,
    paddingVertical: wp(3),
    borderRadius: wp(2),
    alignItems: 'center',
    marginTop: wp(4),
  },
  overlay: {
    position: 'absolute',
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: '100%',
    height: '100%',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: wp(5),
    borderRadius: wp(2.5),
    marginHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: wp(0.25),
    borderBottomColor: Globalstyle.greyColor,
    paddingVertical: wp(3),
  },
  text12400: {
    fontSize: wp(3),
    fontWeight: '400',
    color: 'black',
    fontFamily: 'Roboto',
  },
  text14700: {
    fontSize: wp(3.5),
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: 'black',
  },
  dropdown: {
    backgroundColor: Globalstyle.lightWhiteColor,
    paddingVertical: wp(2.5),
    width: wp(40),
    borderRadius: wp(2),
    marginBottom: wp(4),
  },
});
