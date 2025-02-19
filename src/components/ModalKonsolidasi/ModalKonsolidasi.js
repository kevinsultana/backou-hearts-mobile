// ModalKonsolidasi.js
import React, {useEffect, useState, useRef} from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Globalstyle from '../../style/globalstyle';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function ModalKonsolidasi({
  visible,
  onPressVisible,
  data,
  onSave,
  packingIndex,
}) {
  const [modifiedData, setModifiedData] = useState([]);
  // Untuk tombol "Simpan"
  const [isSaveDisabled, setIsSaveDisabled] = useState(true);
  // Untuk tombol "Simpan dan Lanjutkan"
  const [continueDisabled, setContinueDisabled] = useState(true);
  // Untuk debounce tiap input
  const debounceTimers = useRef({});

  // Inisialisasi modifiedData dari data (yang sudah dikelompokkan), set inputPackedQty ke "0"
  useEffect(() => {
    const initData = data.map(item => ({
      ...item,
      inputPackedQty: '0',
    }));
    setModifiedData(initData);
    debounceTimers.current = {}; // reset timer
  }, [data]);

  // Validasi tombol:
  // - Tombol Simpan aktif jika ada minimal 1 item dengan input > 0 dan tidak melebihi availableQty.
  // - Tombol Simpan dan Lanjutkan aktif jika ada minimal 1 item valid dan belum semua mencapai availableQty.
  useEffect(() => {
    // Tombol Simpan aktif jika ada minimal satu item dengan input valid (input > 0 dan <= availableQty)
    const isSaveEnabled = modifiedData.some(item => {
      const inputQty = Number(item.inputPackedQty);
      const totalMaxQty = Number(item.totalMaxQty) || 0;
      const totalPackedQty = Number(item.totalPackedQty) || 0;
      const availableQty = totalMaxQty - totalPackedQty;
      return inputQty > 0 && inputQty <= availableQty;
    });

    // Tombol "Simpan dan Lanjutkan" aktif jika ada minimal satu item yang inputnya > 0 tetapi belum penuh
    const partiallyPackedExists = modifiedData.some(item => {
      const inputQty = Number(item.inputPackedQty);
      const totalMaxQty = Number(item.totalMaxQty) || 0;
      const totalPackedQty = Number(item.totalPackedQty) || 0;
      const availableQty = totalMaxQty - totalPackedQty;
      return inputQty > 0 && inputQty < availableQty;
    });

    setIsSaveDisabled(!isSaveEnabled);
    setContinueDisabled(!partiallyPackedExists);
  }, [modifiedData]);

  // Fungsi onChangeText dengan debounce 1 detik
  const handleQtyChange = (text, group, index) => {
    let newText = text.replace(/,/g, '.');
    // Update state langsung agar input terasa responsif
    setModifiedData(prev =>
      prev.map((g, i) => (i === index ? {...g, inputPackedQty: newText} : g)),
    );

    // Clear timer sebelumnya jika ada
    if (debounceTimers.current[index]) {
      clearTimeout(debounceTimers.current[index]);
    }
    // Set timer baru
    debounceTimers.current[index] = setTimeout(() => {
      let value = parseFloat(newText);
      if (isNaN(value)) value = 0;
      if (value < 0) value = 0;
      const totalMaxQty = Number(group.totalMaxQty) || 0;
      const totalPackedQty = Number(group.totalPackedQty) || 0;
      const availableQty = totalMaxQty - totalPackedQty;
      if (value > availableQty) value = availableQty;
      const formatted = value.toFixed(2);
      setModifiedData(prev =>
        prev.map((g, i) =>
          i === index ? {...g, inputPackedQty: formatted} : g,
        ),
      );
    }, 1000);
  };

  // Fungsi update melalui tombol plus/minus
  const updateQty = (index, delta) => {
    setModifiedData(prev =>
      prev.map((group, idx) => {
        if (idx === index) {
          let current = Number(group.inputPackedQty) || 0;
          let newVal = current + delta;
          if (newVal < 0) newVal = 0;
          const totalMaxQty = Number(group.totalMaxQty) || 0;
          const totalPackedQty = Number(group.totalPackedQty) || 0;
          const availableQty = totalMaxQty - totalPackedQty;
          if (newVal > availableQty) newVal = availableQty;
          return {...group, inputPackedQty: newVal.toFixed(2)};
        }
        return group;
      }),
    );
  };

  const renderItem = ({item, index}) => {
    const totalMaxQty = Number(item.totalMaxQty) || 0;
    const totalPackedQty = Number(item.totalPackedQty) || 0;
    const availableQty = totalMaxQty - totalPackedQty;
    return (
      <View style={styles.card}>
        <View style={styles.content}>
          <Text style={styles.textHeader}>{item.ItemCode}</Text>
          <View style={{marginBottom: wp(1)}}>
            <Text style={styles.textDesc}>{item.ItemName}</Text>
            <Text style={styles.textDesc}>
              {item.items && item.items[0]?.LocationCode
                ? item.items[0].LocationCode
                : '-'}{' '}
              -{' '}
              {item.items && item.items[0]?.WhCode ? item.items[0].WhCode : '-'}
            </Text>
          </View>
          <View style={{flexDirection: 'row', marginBottom: wp(4)}}>
            <View style={{flex: 1}}>
              <Text style={styles.textDesc}>{availableQty} Qty Tersisa</Text>
            </View>
            <View style={styles.viewQty}>
              <TouchableOpacity
                onPress={() => updateQty(index, -1)}
                style={{marginRight: wp(2)}}>
                <Icon name="minus-circle-outline" size={wp(5)} color="black" />
              </TouchableOpacity>
              <TextInput
                style={styles.textInput}
                keyboardType="numeric"
                value={item.inputPackedQty}
                onChangeText={text => handleQtyChange(text, item, index)}
                placeholder="0"
              />
              <TouchableOpacity
                onPress={() => updateQty(index, +1)}
                style={{marginLeft: wp(2)}}>
                <Icon name="plus-circle-outline" size={wp(5)} color="black" />
              </TouchableOpacity>
              <Text style={styles.textOF}>of</Text>
              <Text style={styles.textQTY}>{availableQty}</Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  const handleSave = () => {
    onSave(modifiedData, false);
  };

  const handleSaveAndContinue = () => {
    onSave(modifiedData, true);
    setModifiedData(data.map(item => ({...item, inputPackedQty: '0'})));
  };

  return (
    <Modal visible={visible} animationType="fade" transparent={true}>
      <Pressable style={styles.modalBackdrop} />
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <View style={styles.modalHeaderRow}>
              <Text style={styles.textModalHeader}>Packing {packingIndex}</Text>
              <TouchableOpacity
                onPress={onPressVisible}
                style={styles.closeButton}>
                <Icon name="close" size={wp(4)} color="white" />
              </TouchableOpacity>
            </View>
            <Text style={styles.textModalSubHeader}>
              Pilih minimal 1 item dan Qty untuk Packing {packingIndex}
            </Text>
          </View>
          <View style={{height: wp(70)}}>
            <FlatList
              data={modifiedData}
              renderItem={renderItem}
              keyExtractor={(item, index) =>
                `${item.ItemCode}-${item.ItemName}-${index}`
              }
            />
          </View>
          <View style={styles.modalButtonContainer}>
            {/* Tombol Simpan dan Lanjutkan: disabled jika tidak ada input valid atau semua input sudah mencapai availableQty */}
            <TouchableOpacity
              onPress={handleSaveAndContinue}
              style={[
                styles.btnContinue,
                continueDisabled && {
                  backgroundColor: Globalstyle.lightGreyColor,
                },
              ]}
              disabled={continueDisabled}>
              <Text style={styles.textContinue}>Simpan dan Lanjutkan</Text>
            </TouchableOpacity>
            {/* Tombol Simpan: hanya disabled jika tidak ada input valid */}
            <TouchableOpacity
              onPress={handleSave}
              style={[styles.btnContinue, {backgroundColor: 'white'}]}
              disabled={isSaveDisabled}>
              <Text
                style={[
                  styles.textContinue,
                  {
                    color: isSaveDisabled
                      ? Globalstyle.placeholderTextColor
                      : 'black',
                    fontWeight: '400',
                  },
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
  modalBackdrop: {
    height: '100%',
    width: '100%',
    position: 'absolute',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: wp(3),
    borderRadius: wp(2.5),
    marginHorizontal: wp(5),
  },
  modalHeader: {
    borderBottomWidth: 1,
    borderColor: Globalstyle.borderColor,
    padding: wp(3),
  },
  modalHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textModalHeader: {
    fontSize: wp(4),
    fontWeight: '700',
    color: Globalstyle.redColor,
    marginBottom: wp(2),
  },
  textModalSubHeader: {
    fontSize: wp(3),
    color: 'black',
  },
  closeButton: {
    backgroundColor: Globalstyle.redColor,
    padding: wp(2),
    borderRadius: wp(10),
    justifyContent: 'center',
  },
  viewQty: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#EFEFEF',
    borderRadius: wp(1),
    paddingHorizontal: wp(2),
    paddingVertical: wp(0.5),
    textAlign: 'center',
    fontSize: wp(3),
    color: 'black',
    width: wp(12),
  },
  textOF: {
    fontSize: wp(3),
    fontWeight: '400',
    color: '#B1B1B1',
    marginHorizontal: wp(2),
  },
  textQTY: {
    fontSize: wp(3),
    fontWeight: '400',
    color: Globalstyle.placeholderTextColor,
  },
  btnContinue: {
    backgroundColor: Globalstyle.redColor,
    alignItems: 'center',
    paddingVertical: wp(3),
    paddingHorizontal: wp(2.5),
    borderRadius: wp(2),
    marginBottom: wp(3),
  },
  textContinue: {
    color: 'white',
    fontSize: wp(3),
    fontWeight: '700',
  },
  modalButtonContainer: {
    marginHorizontal: wp(5),
    marginTop: wp(7),
    marginBottom: wp(5),
  },
  card: {
    paddingHorizontal: wp(5),
    paddingTop: wp(5),
  },
  content: {
    borderBottomWidth: wp(0.25),
    borderColor: '#EFEFEF',
  },
  textHeader: {
    fontSize: wp(3.5),
    fontWeight: '700',
    color: 'black',
    marginBottom: wp(2),
  },
  textDesc: {
    fontSize: wp(3),
    fontWeight: '400',
    color: 'black',
    marginBottom: wp(2),
  },
  textSubDesc: {
    fontSize: wp(3),
    fontWeight: '400',
    color: 'gray',
    marginTop: wp(1),
  },
});
