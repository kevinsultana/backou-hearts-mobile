import {
  FlatList,
  Keyboard,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Globalstyle from '../../style/globalstyle';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
export default function ModalKonsolidasi({
  visible,
  onPressVisible,
  data,
  konsolidasiData,
  finishedKonsolidasi,
  handleIncrement,
}) {
  const [modifiedData, setModifiedData] = useState(
    data.map(item => ({...item, PackedQty: 0})),
  );
  const [packingIndex, setPackingIndex] = useState(1);
  const [DataKonsolidasi, setDataKonsolidasi] = useState([]);

  // console.log('modifieddata :', JSON.stringify(modifiedData, null, 2));

  const [debounceTimeout, setDebounceTimeout] = useState(null);

  const handleQtyChange = (text, index) => {
    // Jika input kosong, tunggu selama 1 detik
    if (text === '') {
      if (debounceTimeout) {
        clearTimeout(debounceTimeout);
      }

      const timeout = setTimeout(() => {
        const newData = [...modifiedData];
        newData[index].PackedQty = 0; // Reset nilai PackedQty ketika input kosong
        setModifiedData(newData);
      }, 1000); // Tunggu selama 1000ms (1 detik)

      setDebounceTimeout(timeout);
    } else {
      // Hapus timeout sebelumnya jika masih berjalan
      if (debounceTimeout) {
        clearTimeout(debounceTimeout);
      }

      // Simpan timeout baru untuk input non-kosong
      const timeout = setTimeout(() => {
        const value = parseFloat(text);
        if (value >= 0 && value <= modifiedData[index].ConfirmItemQty) {
          const newData = [...modifiedData];
          newData[index].PackedQty = parseFloat(value); // Simpan nilai hingga 2 angka desimal
          setModifiedData(newData);
        }
      }, 100); // Jeda 500ms sebelum validasi dilakukan

      setDebounceTimeout(timeout);
    }
  };

  const updateQty = (index, change) => {
    const newData = [...modifiedData];
    const item = newData[index];
    const newPackedQty = Math.max(0, item.PackedQty + change);
    if (newPackedQty <= Math.floor(item.ConfirmItemQty)) {
      newData[index].PackedQty = newPackedQty;
      setModifiedData(newData);
    }
  };

  const konsolidasi = () => {
    finishedKonsolidasi(modifiedData);
  };

  const handleSaveAndContinue = () => {
    const currentPacking = modifiedData
      .filter(item => item.PackedQty > 0)
      .map(item => ({
        PickingListNo: item.PickingListDocNo,
        ItemName: item.ItemName,
        ItemCode: item.ItemCode,
        Qty: item.PackedQty,
      }));

    // console.log(currentPacking);

    if (currentPacking.length > 0) {
      setDataKonsolidasi(prev => [...prev, currentPacking]);
    }

    const updatedData = modifiedData
      .map(item => ({
        ...item,
        ConfirmItemQty: Math.max(0, item.ConfirmItemQty - item.PackedQty),
        PackedQty: 0,
      }))
      .filter(item => item.ConfirmItemQty > 0);
    setModifiedData(updatedData);
    setPackingIndex(prev => prev + 1);
    konsolidasiData(DataKonsolidasi);
    konsolidasi();
  };

  const handleSave = () => {
    konsolidasiData(DataKonsolidasi);
    konsolidasi();
    onPressVisible();
  };

  // useEffect(() => {
  //   konsolidasi();
  // }, []);

  // console.log('modified :', JSON.stringify(modifiedData, null, 2));

  const renderItem = ({item, index}) => {
    return (
      <View style={styles.card}>
        <View style={styles.content}>
          <Text style={styles.textHeader}>{item.ItemCode}</Text>
          <View style={{flexDirection: 'row', marginBottom: wp(4)}}>
            <View style={{flex: 1}}>
              <Text style={styles.textDesc}>{item.ItemName}</Text>
              <Text style={styles.textDesc1}>
                {item.LocationCode} - ({item.WhCode})
              </Text>
              <Text style={styles.textDesc}>
                {item.ConfirmItemQty} Qty Tersisa
              </Text>
            </View>
            <View style={styles.viewQty}>
              <TouchableOpacity
                onPress={() => updateQty(index, -1)}
                style={{marginRight: wp(2)}}>
                <Icon
                  name="minus-circle-outline"
                  size={wp(5)}
                  color={'black'}
                />
              </TouchableOpacity>
              <TextInput
                style={styles.textInput}
                placeholder="0.00"
                value={item.PackedQty.toFixed(2)} // Menampilkan nilai dengan dua desimal
                keyboardType="numeric"
                onChangeText={text => handleQtyChange(text, index)}
              />
              <TouchableOpacity
                onPress={() => updateQty(index, 1)}
                style={{marginLeft: wp(2)}}>
                <Icon name="plus-circle-outline" size={wp(5)} color={'black'} />
              </TouchableOpacity>
              <Text style={styles.textOF}>of</Text>
              <Text style={styles.textQTY}>{item.ConfirmItemQty}</Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <Modal
      visible={visible}
      onRequestClose={onPressVisible}
      animationType="fade"
      transparent={true}>
      <Pressable style={styles.modalBackdrop} onPress={onPressVisible} />
      <View style={styles.modalContainer}>
        <View
          style={{
            backgroundColor: 'white',
            padding: wp(1),
            borderRadius: wp(2.5),
            marginHorizontal: wp(5),
          }}>
          <View
            style={{
              borderBottomWidth: 1,
              borderColor: Globalstyle.borderColor,
            }}>
            <View style={styles.viewHeader}>
              <Text style={styles.textModalHeader}>Packing {packingIndex}</Text>
              <Text style={styles.textModalSubHeader}>
                Pilih item dan atur untuk Packing {packingIndex}
              </Text>
            </View>
          </View>
          <View style={{height: wp(70)}}>
            <FlatList
              data={modifiedData}
              renderItem={renderItem}
              ListEmptyComponent={
                <View
                  style={{
                    justifyContent: 'center',
                    marginHorizontal: wp(20),
                    marginVertical: wp(20),
                  }}>
                  <Text
                    style={{
                      textAlign: 'center',
                      color: 'black',
                      fontSize: wp(3),
                    }}>
                    Item Sudah Terpacking Semua Silahkan Klik Simpan
                  </Text>
                </View>
              }
            />
          </View>
          <View
            style={{
              marginHorizontal: wp(5),
              marginTop: wp(7),
              marginBottom: wp(5),
            }}>
            <TouchableOpacity
              onPress={handleSaveAndContinue}
              // disabled={modifiedData[0]?.PackedQty === 0 ? true : false}
              style={styles.btnContinue}>
              <Text style={styles.textContinue}>Simpan dan Lanjutkan</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleSave}
              style={[styles.btnContinue, {backgroundColor: 'white'}]}>
              <Text
                style={[
                  styles.textContinue,
                  {color: 'black', fontWeight: '400'},
                ]}>
                Simpan
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  textInput: {
    borderWidth: 1,
    borderColor: '#EFEFEF',
    borderRadius: wp(1),
    paddingHorizontal: wp(2),
    paddingVertical: wp(0.5),
    textAlign: 'center',
    fontSize: wp(3),
    color: 'black',
    width: wp(10), // Sesuaikan dengan lebar yang diinginkan
  },
  textContinue: {
    color: 'white',
    fontSize: wp(3),
    fontWeight: '700',
    fontFamily: 'Roboto',
  },
  btnContinue: {
    backgroundColor: Globalstyle.redColor,
    alignItems: 'center',
    paddingVertical: wp(3),
    paddingHorizontal: wp(2.5),
    borderRadius: wp(2),
  },
  textModalSubHeader: {
    fontSize: wp(3),
    fontWeight: '400',
    fontFamily: 'Roboto',
    color: 'black',
  },
  textModalHeader: {
    fontSize: wp(4),
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: Globalstyle.redColor,
    marginBottom: wp(3),
  },
  viewHeader: {
    marginHorizontal: wp(5),
    marginTop: wp(5),
    marginBottom: wp(3),
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  modalBackdrop: {
    height: '100%',
    width: '100%',
    position: 'absolute',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  textQTY: {
    fontWeight: '400',
    fontSize: wp(3),
    fontFamily: 'Roboto',
    color: Globalstyle.placeholderTextColor,
  },
  textOF: {
    fontWeight: '400',
    fontSize: wp(3),
    fontFamily: 'Roboto',
    color: '#B1B1B1',
    marginLeft: wp(2),
    marginRight: wp(1),
  },
  viewQty: {
    alignSelf: 'flex-end',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textHeader: {
    fontSize: wp(3.5),
    fontWeight: '700',
    color: 'black',
    fontFamily: 'Roboto',
    marginBottom: wp(3),
  },
  content: {
    borderBottomWidth: wp(0.25),
    borderColor: '#EFEFEF',
  },
  card: {
    paddingHorizontal: wp(5),
    paddingTop: wp(5),
  },
  textDesc1: {
    fontWeight: '400',
    fontSize: wp(3),
    fontFamily: 'Roboto',
    color: 'black',
    marginVertical: wp(2),
  },
  textDesc: {
    fontWeight: '400',
    fontSize: wp(3),
    fontFamily: 'Roboto',
    color: 'black',
  },
});
