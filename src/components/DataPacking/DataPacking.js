import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import FormInputPacking from '../FormInputPacking/FormInputPacking';
import DateTimePicker from '@react-native-community/datetimepicker';
import Globalstyle from '../../style/globalstyle';
import Icon from 'react-native-vector-icons/Ionicons';
import {Dropdown} from 'react-native-element-dropdown';

export default function DataPacking({dataPackingItem, onDataUpdate}) {
  // console.log('datapacking.js', JSON.stringify(dataPackingItem, null, 2));

  const [collapse, setCollapse] = useState(true);
  const [dataInput, setDataInput] = useState({
    NamaKontak: '',
    NomorKontak: '',
    TanggalPengiriman: new Date(),
    AlamatPengiriman: '',
    AlamatPengirim: '',
    Berat: '',
    Keterangan: '',
    MetodePengiriman: '',
    Expedisi: '',
  });

  // const completedData = dataPackingItem.map(item => ({
  //   ...item,
  //   ...dataInput,
  // }));

  // console.log('dataINPUT.js', JSON.stringify(dataInput, null, 2));
  const handleInputChange = (field, value) => {
    const updatedData = {...dataInput, [field]: value};
    setDataInput(updatedData);
    onDataUpdate(updatedData); // Kirim data ke parent
    // console.log(updatedData);
  };

  // console.log(dataInput);

  const [valueMetodePengiriman, setValueMetodePengiriman] = useState(null);
  const metodePengiriman = [
    // {label: 'Pilih Pengiriman', value: ''},
    {label: 'Delivery', value: 'Delivery'},
    {label: 'Pickup', value: 'Pickup'},
  ];

  const [valueExpedisi, setValueExpedisi] = useState(null);
  const expedisi = [
    // {label: 'Pilih Expedisi', value: ''},
    {label: 'JNE', value: 'JNE'},
    {label: 'GOJEK', value: 'GOJEK'},
    {label: 'GRAB', value: 'GRAB'},
    {label: 'Cargo', value: 'Cargo'},
  ];

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [datePicker, setDatePicker] = useState(new Date());

  // console.log(datePicker);

  const selectedDate = datePicker.toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const onChangeDate = (event, selectedDate) => {
    if (selectedDate) {
      setDatePicker(selectedDate); // Tetap simpan sebagai objek Date
      const selectDate = selectedDate.toISOString().split('T')[0]; // Konversi ke string ISO untuk keperluan lain
      handleInputChange('TanggalPengiriman', selectDate);
    }
    setShowDatePicker(false); // Tutup date picker
  };
  const renderItem = ({item, index}) => {
    const date = new Date(item.ChangeDateTime);
    const options = {year: 'numeric', month: 'long', day: 'numeric'};
    const formattedDate = date.toLocaleDateString('id-ID', options);

    return (
      <View style={{borderWidth: 1, borderRadius: 12, marginBottom: 20}}>
        <Pressable onPress={() => setCollapse(!collapse)}>
          <View style={{padding: 12}}>
            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <Text style={styles.textPacking}>Packing {index + 1}</Text>
              <TouchableOpacity onPress={() => setCollapse(!collapse)}>
                <Icon
                  name={collapse ? 'chevron-up' : 'chevron-down'}
                  size={24}
                  color={Globalstyle.redColor}
                />
              </TouchableOpacity>
            </View>
            <Text style={[styles.textItemForm, {marginTop: 12}]}>
              {item.TransactionName} - {item.CustomerName}
            </Text>
          </View>
          {collapse && <View style={{borderBottomWidth: 1}} />}
        </Pressable>

        {/* isi */}
        {collapse && (
          <View style={{marginHorizontal: 12, marginTop: 16}}>
            {/* dibuat oleh tanggal */}
            <View
              style={{
                flexDirection: 'row',
                // justifyContent: 'space-between',
                marginBottom: 16,
              }}>
              <View style={{flex: 2}}>
                <Text style={styles.textItemForm}>Di Buat Oleh</Text>
                <Text style={[styles.textItemForm, {fontWeight: '700'}]}>
                  "item.namaOrang"
                </Text>
              </View>
              <View style={{flex: 1.3}}>
                <Text style={styles.textItemForm}>Tanggal Packing</Text>
                <Text style={[styles.textItemForm, {fontWeight: '700'}]}>
                  {formattedDate}
                </Text>
              </View>
            </View>

            {/* metode pengiriman */}
            <View
              style={{
                marginBottom: 16,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <View style={{flex: 2}}>
                <Text style={styles.textItemForm}>Metode Pengiriman</Text>
                <Dropdown
                  style={{
                    backgroundColor: Globalstyle.lightWhiteColor,
                    paddingVertical: 10,
                    paddingHorizontal: 8,
                    borderRadius: 8,
                    width: 131,
                  }}
                  placeholder="Pilih Pengiriman"
                  placeholderStyle={{
                    color: 'black',
                    fontSize: 12,
                    fontWeight: '400',
                    fontFamily: 'Roboto',
                  }}
                  itemTextStyle={{
                    color: 'black',
                    fontSize: 12,
                    fontWeight: '400',
                    fontFamily: 'Roboto',
                  }}
                  selectedTextStyle={{
                    color: 'black',
                    fontSize: 12,
                    fontWeight: '400',
                    fontFamily: 'Roboto',
                  }}
                  data={metodePengiriman}
                  labelField={'label'}
                  valueField={'value'}
                  value={dataInput.MetodePengiriman}
                  onChange={item => {
                    handleInputChange('MetodePengiriman', item.value);
                  }}
                />
              </View>
              <View style={{flex: 1.3}}>
                <Text style={styles.textItemForm}>Ekspedisi</Text>
                <Dropdown
                  style={{
                    backgroundColor: Globalstyle.lightWhiteColor,
                    paddingVertical: 10,
                    paddingHorizontal: 8,
                    borderRadius: 8,
                    // width: 131,
                  }}
                  itemTextStyle={{
                    color: 'black',
                    fontSize: 12,
                    fontWeight: '400',
                    fontFamily: 'Roboto',
                  }}
                  selectedTextStyle={{
                    color: 'black',
                    fontSize: 12,
                    fontWeight: '400',
                    fontFamily: 'Roboto',
                  }}
                  placeholder="Pilih Expedisi"
                  placeholderStyle={{
                    color: 'black',
                    fontSize: 12,
                    fontWeight: '400',
                    fontFamily: 'Roboto',
                  }}
                  data={expedisi}
                  labelField={'label'}
                  valueField={'value'}
                  value={dataInput.Expedisi}
                  onChange={item => {
                    handleInputChange('Expedisi', item.value);
                  }}
                />
              </View>
            </View>

            {/* input */}
            <View style={{marginBottom: 16}}>
              <FormInputPacking
                title={'Nama Kontak'}
                value={dataInput.NamaKontak}
                onChangeText={value => handleInputChange('NamaKontak', value)}
              />
            </View>
            <View style={{marginBottom: 16}}>
              <FormInputPacking
                title={'Nomor Kontak'}
                value={dataInput.NomorKontak}
                onChangeText={value => handleInputChange('NomorKontak', value)}
              />
            </View>
            <View
              style={{
                marginBottom: 16,
                flexDirection: 'row',
                alignItems: 'flex-end',
              }}>
              <FormInputPacking
                title={'Tanggal Pengiriman'}
                width="90%"
                datePicker={true}
                value={selectedDate}
                onChangeText={value =>
                  handleInputChange('TanggalPengiriman', value)
                }
              />
              <TouchableOpacity onPress={() => setShowDatePicker(true)}>
                <Icon name="calendar-sharp" size={20} color={'#444444'} />
              </TouchableOpacity>
            </View>
            <View style={{marginBottom: 16}}>
              <FormInputPacking
                title={'Alamat Pengiriman'}
                value={dataInput.AlamatPengiriman}
                onChangeText={value =>
                  handleInputChange('AlamatPengiriman', value)
                }
              />
            </View>
            <View style={{marginBottom: 16}}>
              <FormInputPacking
                title={'Berat'}
                width="50%"
                value={dataInput.Berat}
                onChangeText={value => handleInputChange('Berat', value)}
              />
            </View>
            <View style={{marginBottom: 16}}>
              <FormInputPacking
                title={'Alamat Pengirim'}
                value={dataInput.AlamatPengirim}
                onChangeText={value =>
                  handleInputChange('AlamatPengirim', value)
                }
              />
            </View>
            <View>
              <FormInputPacking
                title={'Keterangan'}
                value={dataInput.Keterangan}
                onChangeText={value => handleInputChange('Keterangan', value)}
              />
            </View>
          </View>
        )}

        {showDatePicker && (
          <DateTimePicker
            testID="dateTimePicker"
            value={datePicker}
            mode={'date'}
            display="default"
            onChange={onChangeDate}
          />
        )}

        {/* action Btn */}
        {collapse && (
          <View style={{marginVertical: 20}}>
            <TouchableOpacity>
              <Text style={{textAlign: 'center', color: Globalstyle.redColor}}>
                Simpan
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };
  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={dataPackingItem}
      renderItem={renderItem}
    />
  );
}

const styles = StyleSheet.create({
  textItemForm: {
    fontSize: 12,
    fontWeight: '400',
    color: 'black',
    fontFamily: 'Roboto',
  },
  textPacking: {
    fontSize: 14,
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: 'black',
  },
});
