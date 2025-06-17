import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useContext, useEffect, useState, useRef} from 'react';
import FormInputPacking from '../FormInputPacking/FormInputPacking';
import Globalstyle from '../../style/globalstyle';
import Icon from 'react-native-vector-icons/Ionicons';
import FontistoIcon from 'react-native-vector-icons/Fontisto';
import {Dropdown} from 'react-native-element-dropdown';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {GlobalContext} from '../../context/GlobalContext';
import Toast from 'react-native-toast-message';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import BaseApi from '../../API/BaseApi';
import EncryptedStorage from 'react-native-encrypted-storage';
import {isAxiosError} from 'axios';

export default function DataPacking({
  dataPackingItem,
  onDataUpdate,
  pickingSummaryData,
}) {
  const {userProfile} = useContext(GlobalContext);

  const [collapseStates, setCollapseStates] = useState({0: true});
  const [dataInputs, setDataInputs] = useState(
    dataPackingItem.reduce((acc, item, index) => {
      acc = {...acc, [index]: {item}};
      return acc;
    }, {}),
  );

  const toggleCollapse = index => {
    setCollapseStates(prevState => ({
      ...prevState,
      [index]: !prevState[index],
    }));
  };

  const handleInputChange = (index, field, value) => {
    setDataInputs(prevState => {
      const updatedItem = {
        ...(prevState[index] || {}),
        [field]: value,
        ...(field === 'MetodePengiriman' && value === 'Self Pick Up'
          ? {Expedisi: '', ETA: '', ExpedisiCode: ''}
          : {}),
      };
      const updatedState = {
        ...prevState,
        [index]: updatedItem,
      };
      onDataUpdate(updatedState);
      return updatedState;
    });
  };

  useEffect(() => {
    onDataUpdate(dataInputs);
  }, [dataInputs]);

  // State dan fungsi untuk modal DateTimePicker
  const datePickerHandled = useRef(false);
  const [datePickerState, setDatePickerState] = useState({
    show: false,
    selectedDate: new Date(),
    activeIndex: null,
  });

  const showDatePicker = index => {
    setDatePickerState(prev => ({
      ...prev,
      show: true,
      activeIndex: index,
    }));
  };

  const handleDateConfirm = selectedDate => {
    if (!datePickerHandled.current) {
      datePickerHandled.current = true;
      const formattedDate = selectedDate.toISOString().split('T')[0];

      setDataInputs(prevState => {
        const updatedState = {
          ...prevState,
          [datePickerState.activeIndex]: {
            ...prevState[datePickerState.activeIndex],
            TanggalPengiriman: formattedDate,
          },
        };
        onDataUpdate(updatedState);
        return updatedState;
      });

      setTimeout(() => {
        datePickerHandled.current = false;
      }, 300);
    }
    setDatePickerState(prev => ({
      ...prev,
      show: false,
      activeIndex: null,
    }));
  };

  const handleCancel = () => {
    setDatePickerState(prev => ({
      ...prev,
      show: false,
      activeIndex: null,
    }));
  };

  const metodePengiriman = [
    {label: 'Delivery', value: 'Delivery'},
    {label: 'Self Pick Up', value: 'Self Pick Up'},
  ];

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

  const [expedisi, setExpedisi] = useState([]);

  useEffect(() => {
    const initialDataInputs = dataPackingItem.reduce((acc, item, index) => {
      acc[index] = {
        NamaKontak: pickingSummaryData?.[0]?.DeliveryContactName || '',
        NomorKontak: pickingSummaryData?.[0]?.DeliveryContactNo || '',
        AlamatPengiriman: pickingSummaryData?.[0]?.DeliveryAddress || '',
        AlamatPengirim: pickingSummaryData?.[0]?.WhAddress || '',
        Berat: '',
      };
      return acc;
    }, {});
    setDataInputs(initialDataInputs);
  }, []);

  const handleBeratChange = (value, index) => {
    let sanitizedValue = value.replace(/[^0-9.]/g, ''); // Hanya angka dan titik

    // Jika user hanya memasukkan "." maka ubah jadi "0."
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
      sanitizedValue = parts[0] + '.' + parts[1];
    }

    // Batasi maksimal 2 angka di belakang koma
    if (sanitizedValue.includes('.')) {
      const [integerPart, decimalPart] = sanitizedValue.split('.');
      sanitizedValue = integerPart + '.' + decimalPart.slice(0, 2);
    }

    handleInputChange(index, 'Berat', sanitizedValue);
  };

  const copyDataFromFirstPacking = index => {
    if (index > 0 && dataPackingItem[0]) {
      const sourceData = dataInputs[0];
      setDataInputs(prevState => {
        const updatedState = {
          ...prevState,
          [index]: {
            ...sourceData,
            ItemPacked: dataPackingItem[index].ItemPacked,
          },
        };
        onDataUpdate(updatedState);
        return updatedState;
      });
    }
  };

  const isVisibleSave = dataPackingItem.length > 1;

  const renderItem = ({item, index}) => {
    const date = new Date();
    const options = {year: 'numeric', month: 'long', day: 'numeric'};
    const formattedDate = date.toLocaleDateString('id-ID', options);
    const isCollapsed = collapseStates[index];
    const totalPacked = item.reduce((total, curr) => total + curr.Qty, 0);
    const inputData = dataInputs[index] || {};
    const {TransactionName, CustomerName} = pickingSummaryData[0] || {};

    const maxPacking = index + 1 === dataPackingItem.length;

    const groupedItems = item.reduce((acc, curr) => {
      const key = `${curr.ItemCode}-${curr.ItemName}`;
      if (!acc[key]) {
        acc[key] = {...curr};
      } else {
        acc[key].Qty += curr.Qty;
      }
      return acc;
    }, {});

    const totalItems = Object.values(groupedItems);

    // console.log(JSON.stringify(inputData.MetodePengiriman, null, 2));

    return (
      <View
        key={index}
        style={{
          borderWidth: wp(0.25),
          borderColor: Globalstyle.borderColor,
          borderRadius: wp(3),
          marginBottom: wp(5),
        }}>
        <Pressable onPress={() => toggleCollapse(index)}>
          <View
            style={{
              padding: wp(3),
              backgroundColor: Globalstyle.lightWhiteColor,
              borderTopRightRadius: wp(3),
              borderTopLeftRadius: wp(3),
            }}>
            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text style={styles.textPacking}>Packing {index + 1}</Text>
              <TouchableOpacity onPress={() => toggleCollapse(index)}>
                <Icon
                  name={isCollapsed ? 'chevron-up' : 'chevron-down'}
                  size={wp(6)}
                  color={Globalstyle.redColor}
                />
              </TouchableOpacity>
            </View>
            <Text style={[styles.textItemForm, {marginTop: hp(1.3)}]}>
              {TransactionName} - {CustomerName} - {totalItems.length} item -{' '}
              {totalPacked} pcs
            </Text>
          </View>
          {isCollapsed && (
            <View
              style={{
                borderBottomWidth: wp(0.25),
                borderColor: Globalstyle.borderColor,
              }}
            />
          )}
        </Pressable>

        {isCollapsed && (
          <View style={{marginHorizontal: wp(3), marginTop: wp(4)}}>
            {index > 0 && (
              <TouchableOpacity
                style={{
                  backgroundColor: Globalstyle.redColor,
                  padding: wp(2),
                  borderRadius: wp(2),
                  marginBottom: wp(4),
                  width: wp(35),
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
                onPress={() => copyDataFromFirstPacking(index)}>
                <FontistoIcon
                  name="checkbox-active"
                  size={wp(3)}
                  color="white"
                />
                <Text
                  style={{
                    color: 'white',
                    marginLeft: wp(1.5),
                    fontSize: wp(3),
                  }}>
                  Salin dari packing 1
                </Text>
              </TouchableOpacity>
            )}
            <View
              style={{
                flexDirection: 'row',
                marginBottom: wp(4),
              }}>
              <View style={{flex: 2}}>
                <Text style={styles.textItemForm}>Di Buat Oleh</Text>
                <Text
                  style={[
                    styles.textItemForm,
                    {fontWeight: '700', width: wp(45)},
                  ]}>
                  {userProfile[0]?.EmployeeName}
                </Text>
              </View>
              <View style={{flex: 1.3}}>
                <Text style={styles.textItemForm}>Tanggal Packing</Text>
                <Text
                  style={[
                    styles.textItemForm,
                    {fontWeight: '700', width: wp(30)},
                  ]}>
                  {formattedDate}
                </Text>
              </View>
            </View>
            <View style={{marginBottom: 16}}>
              <FormInputPacking
                title="Nama Kontak"
                autoCapitalize="words"
                value={inputData.NamaKontak}
                onChangeText={value => {
                  const onlyLetters = value.replace(/[^a-zA-Z\s]/g, '');
                  if (onlyLetters.length > 30) {
                    Toast.show({
                      type: 'error',
                      text1: 'Nama Kontak tidak boleh lebih dari 30 karakter',
                    });
                  }
                  const limitedValue = onlyLetters.slice(0, 30);
                  handleInputChange(index, 'NamaKontak', limitedValue);
                }}
                borderColor={
                  inputData.NamaKontak === ''
                    ? Globalstyle.redColor
                    : Globalstyle.lightGreyColor
                }
              />
            </View>
            <View style={{marginBottom: wp(4)}}>
              <FormInputPacking
                title="Nomor Kontak"
                value={inputData.NomorKontak}
                keyboardType="phone-pad"
                onChangeText={value => {
                  const onlyNumbers = value.replace(/[^0-9]/g, '');
                  if (onlyNumbers.length >= 2 && !/^08/.test(onlyNumbers)) {
                    Toast.show({
                      type: 'error',
                      text1: 'Nomor Kontak harus dimulai dengan 08',
                    });
                    return;
                  }
                  if (onlyNumbers.length > 13) {
                    Toast.show({
                      type: 'error',
                      text1: 'Nomor Kontak tidak boleh lebih dari 13 karakter',
                    });
                  }
                  const limitedValue = onlyNumbers.slice(0, 13);
                  handleInputChange(index, 'NomorKontak', limitedValue);
                }}
                borderColor={
                  inputData.NomorKontak?.length < 10
                    ? Globalstyle.redColor
                    : Globalstyle.lightGreyColor
                }
              />
            </View>
            <View style={{marginBottom: wp(4)}}>
              <Pressable
                onPress={() => showDatePicker(index)}
                style={{flexDirection: 'row', alignItems: 'flex-end'}}>
                <FormInputPacking
                  title="Tanggal Pengiriman"
                  width="90%"
                  datePicker={true}
                  value={inputData.TanggalPengiriman}
                  onChangeText={value =>
                    handleInputChange(index, 'TanggalPengiriman', value)
                  }
                  borderColor={
                    inputData.TanggalPengiriman === undefined
                      ? Globalstyle.redColor
                      : Globalstyle.lightGreyColor
                  }
                />
                <TouchableOpacity
                  onPress={() => showDatePicker(index)}
                  style={{marginBottom: wp(2)}}>
                  <Icon
                    name="calendar-sharp"
                    size={wp(6)}
                    color={Globalstyle.greyColor}
                  />
                </TouchableOpacity>
              </Pressable>
              {/* Modal Date Picker */}
              <DateTimePickerModal
                isVisible={datePickerState.show}
                mode="date"
                date={datePickerState.selectedDate}
                onConfirm={handleDateConfirm}
                onCancel={handleCancel}
              />
            </View>
            <View
              style={{
                marginBottom: wp(4),
                flexDirection: 'column',
                gap: hp(1),
              }}>
              <View>
                <View
                  style={{
                    flexDirection: 'row',
                  }}>
                  <Text style={styles.textItemForm}>Metode Pengiriman</Text>
                  <Text
                    style={{color: Globalstyle.redColor, marginLeft: wp(1)}}>
                    *
                  </Text>
                </View>
                <Dropdown
                  style={{
                    backgroundColor: Globalstyle.bgColorCard,
                    paddingVertical: wp(2.5),
                    paddingHorizontal: wp(2),
                    borderRadius: wp(2),
                    width: wp(85),
                    borderWidth: wp(0.25),
                    borderColor:
                      inputData.MetodePengiriman === undefined
                        ? Globalstyle.redColor
                        : Globalstyle.lightGreyColor,
                  }}
                  placeholder="Pilih Pengiriman"
                  placeholderStyle={{
                    color: 'black',
                    fontSize: wp(3),
                    fontWeight: '400',
                    fontFamily: 'Roboto',
                  }}
                  itemTextStyle={{
                    color: 'black',
                    fontSize: wp(3),
                    fontWeight: '700',
                    fontFamily: 'Roboto',
                  }}
                  selectedTextStyle={{
                    color: 'black',
                    fontSize: wp(3),
                    fontWeight: '700',
                    fontFamily: 'Roboto',
                  }}
                  data={metodePengiriman}
                  labelField="label"
                  valueField="value"
                  value={inputData.MetodePengiriman}
                  onChange={item => {
                    handleInputChange(index, 'MetodePengiriman', item.value);
                  }}
                />
              </View>
              {inputData.MetodePengiriman === 'Delivery' && (
                <View style={{marginTop: wp(2)}}>
                  <View style={{flexDirection: 'row'}}>
                    <Text style={styles.textItemForm}>Ekspedisi</Text>
                    <Text
                      style={{color: Globalstyle.redColor, marginLeft: wp(1)}}>
                      *
                    </Text>
                  </View>
                  <Dropdown
                    style={{
                      backgroundColor: Globalstyle.bgColorCard,
                      paddingVertical: wp(2.5),
                      paddingHorizontal: wp(2),
                      borderRadius: wp(2),
                      borderWidth: wp(0.25),
                      borderColor:
                        inputData.ExpedisiCode === undefined
                          ? Globalstyle.redColor
                          : Globalstyle.lightGreyColor,
                    }}
                    itemTextStyle={{
                      color: 'black',
                      fontSize: wp(3),
                      fontWeight: '700',
                      fontFamily: 'Roboto',
                    }}
                    selectedTextStyle={{
                      color: 'black',
                      fontSize: wp(3),
                      fontWeight: '700',
                      fontFamily: 'Roboto',
                    }}
                    placeholder={
                      expedisi.length === 0 ? 'Loading...' : 'Pilih Ekspedisi'
                    }
                    placeholderStyle={{
                      color: 'black',
                      fontSize: wp(3),
                      fontWeight: '400',
                      fontFamily: 'Roboto',
                    }}
                    data={expedisi.map(item => ({
                      label: item.ExpeditionName,
                      value: item.ExpeditionCode,
                    }))}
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
                    labelField="label"
                    valueField="value"
                    value={inputData.ExpedisiCode}
                    onChange={item => {
                      handleInputChange(index, 'Expedisi', item.label);
                      setTimeout(() => {
                        handleInputChange(index, 'ExpedisiCode', item.value);
                      }, 10);
                    }}
                  />
                </View>
              )}
            </View>
            <View style={{marginBottom: wp(4)}}>
              <FormInputPacking
                title="Alamat Tujuan"
                multiline={true}
                textAlignVertical="top"
                value={inputData.AlamatPengiriman}
                onChangeText={value =>
                  handleInputChange(index, 'AlamatPengiriman', value)
                }
                borderColor={
                  inputData.AlamatPengiriman === ''
                    ? Globalstyle.redColor
                    : Globalstyle.lightGreyColor
                }
              />
            </View>
            <View style={{marginBottom: wp(4), flexDirection: 'row'}}>
              <FormInputPacking
                keyboardType="numeric"
                title="Berat"
                placeholder={'0.00'}
                placeholderTextColor={Globalstyle.blackColor}
                required={false}
                width="50%"
                value={inputData.Berat}
                onChangeText={value => handleBeratChange(value, index)}
              />
              {inputData.MetodePengiriman === 'Delivery' && (
                <FormInputPacking
                  keyboardType="number-pad"
                  desc="Hari"
                  title="Estimasi Tiba"
                  width="50%"
                  value={inputData.ETA}
                  onChangeText={value => {
                    const numericValue = value.replace(/[^0-9]/g, '');
                    handleInputChange(index, 'ETA', numericValue);
                  }}
                  borderColor={
                    inputData.ETA === undefined || inputData.ETA === ''
                      ? Globalstyle.redColor
                      : Globalstyle.lightGreyColor
                  }
                />
              )}
            </View>
            <View style={{marginBottom: wp(4)}}>
              <FormInputPacking
                title="Alamat Pengirim"
                value={inputData.AlamatPengirim}
                onChangeText={value =>
                  handleInputChange(index, 'AlamatPengirim', value)
                }
                borderColor={
                  inputData.AlamatPengirim === ''
                    ? Globalstyle.redColor
                    : Globalstyle.lightGreyColor
                }
              />
            </View>
            <View style={{marginBottom: wp(4)}}>
              <FormInputPacking
                title="Keterangan"
                required={false}
                value={inputData.Keterangan}
                onChangeText={value =>
                  handleInputChange(index, 'Keterangan', value)
                }
              />
            </View>
          </View>
        )}
        {isCollapsed && isVisibleSave && !maxPacking && (
          <View style={{marginVertical: wp(5)}}>
            <TouchableOpacity
              onPress={() => {
                toggleCollapse(index), toggleCollapse(index + 1);
              }}>
              <Text
                style={{
                  fontSize: wp(3),
                  fontWeight: '400',
                  fontFamily: 'Roboto',
                  textAlign: 'center',
                  color: Globalstyle.redColor,
                }}>
                Simpan
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

  return (
    <View>
      <FlatList
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        data={dataPackingItem}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  textItemForm: {
    fontSize: wp(3),
    fontWeight: '400',
    color: 'black',
    fontFamily: 'Roboto',
  },
  textPacking: {
    fontSize: wp(3),
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: 'black',
  },
});
