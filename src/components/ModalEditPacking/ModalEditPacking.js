// ModalEditPacking.js
import React, {useState, useEffect, useRef} from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';
import Globalstyle from '../../style/globalstyle';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function ModalEditPacking({
  visible,
  onClose,
  group,
  mainData,
  onSave,
  packingIndex,
}) {
  // "group" adalah array data packing yang akan diedit
  const [editedData, setEditedData] = useState([]);
  const debounceTimers = useRef({});

  useEffect(() => {
    if (!group || group.length === 0) return;
    // Agregasi data grup berdasarkan ItemCode dan ItemName,
    // sehingga didapatkan currentGroupQty per item.
    const aggregated = {};
    group.forEach(item => {
      const key = `${item.ItemCode}-${item.ItemName}`;
      if (!aggregated[key]) {
        aggregated[key] = {
          ItemCode: item.ItemCode,
          ItemName: item.ItemName,
          currentGroupQty: Number(item.Qty),
        };
      } else {
        aggregated[key].currentGroupQty += Number(item.Qty);
      }
    });
    // Untuk setiap item, hitung totalMaxQty & totalPackedQty dari mainData.
    // Karena data grup sudah masuk ke mainData, kita tambahkan kembali currentGroupQty
    // agar perhitungan availableQty sesuai.
    const aggregatedData = Object.values(aggregated).map(aggItem => {
      const {ItemCode, ItemName, currentGroupQty} = aggItem;
      const filteredMain = mainData.filter(
        m => m.ItemCode === ItemCode && m.ItemName === ItemName,
      );
      const totalMaxQty = filteredMain.reduce(
        (sum, m) => sum + Number(m.ConfirmItemQty),
        0,
      );
      const totalPackedQty = filteredMain.reduce(
        (sum, m) => sum + Number(m.PackedQty),
        0,
      );
      // availableQty = totalMaxQty - (totalPackedQty - currentGroupQty)
      const availableQty = totalMaxQty - (totalPackedQty - currentGroupQty);
      return {
        ItemCode,
        ItemName,
        totalMaxQty,
        totalPackedQty,
        currentGroupQty,
        inputPackedQty: currentGroupQty.toFixed(2),
        availableQty,
      };
    });
    setEditedData(aggregatedData);
    debounceTimers.current = {};
  }, [group, mainData]);

  // Fungsi untuk menangani perubahan input (dengan debounce)
  const handleQtyChange = (text, item, index) => {
    let newText = text.replace(/,/g, '.');
    setEditedData(prev =>
      prev.map((d, i) => (i === index ? {...d, inputPackedQty: newText} : d)),
    );
    if (debounceTimers.current[index]) {
      clearTimeout(debounceTimers.current[index]);
    }
    debounceTimers.current[index] = setTimeout(() => {
      let value = parseFloat(newText);
      if (isNaN(value)) value = 0;
      if (value < 0) value = 0;
      if (value > item.availableQty) value = item.availableQty;
      const formatted = value.toFixed(2);
      setEditedData(prev =>
        prev.map((d, i) =>
          i === index ? {...d, inputPackedQty: formatted} : d,
        ),
      );
    }, 1000);
  };

  // Update qty melalui tombol plus/minus
  const updateQty = (index, delta) => {
    setEditedData(prev =>
      prev.map((d, i) => {
        if (i === index) {
          let current = Number(d.inputPackedQty) || 0;
          let newVal = current + delta;
          if (newVal < 0) newVal = 0;
          if (newVal > d.availableQty) newVal = d.availableQty;
          return {...d, inputPackedQty: newVal.toFixed(2)};
        }
        return d;
      }),
    );
  };

  const renderItem = ({item, index}) => (
    <View style={styles.card}>
      <View style={styles.content}>
        <Text style={styles.textHeader}>{item.ItemCode}</Text>
        <View style={styles.viewQty}>
          <View>
            <Text style={styles.textDesc}>{item.ItemName}</Text>
            <Text style={styles.textDesc}>
              Available: {item.availableQty} Qty
            </Text>
          </View>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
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
          </View>
        </View>
      </View>
    </View>
  );

  // Saat Save ditekan, kirim data edited ke parent
  const handleSave = () => {
    onSave(editedData);
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={true}
      onRequestClose={onClose}>
      <Pressable style={styles.modalBackdrop} onPress={onClose} />
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.textModalHeader}>
              Edit Packing {packingIndex}
            </Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Icon name="close" size={wp(4)} color="white" />
            </TouchableOpacity>
          </View>
          <FlatList
            data={editedData}
            renderItem={renderItem}
            keyExtractor={(item, index) =>
              `${item.ItemCode}-${item.ItemName}-${index}`
            }
          />
          <TouchableOpacity onPress={handleSave} style={styles.btnSave}>
            <Text style={styles.textSave}>Simpan</Text>
          </TouchableOpacity>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: wp(3),
  },
  textModalHeader: {
    fontSize: wp(4),
    fontWeight: '700',
    color: Globalstyle.redColor,
  },
  closeButton: {
    backgroundColor: Globalstyle.redColor,
    padding: wp(2),
    borderRadius: wp(10),
  },
  card: {
    paddingHorizontal: wp(5),
    paddingVertical: wp(3),
    borderBottomWidth: wp(0.25),
    borderColor: '#EFEFEF',
  },
  content: {},
  textHeader: {
    fontSize: wp(3.5),
    fontWeight: '700',
    marginBottom: wp(1),
    color: Globalstyle.blackColor,
  },
  textDesc: {
    fontSize: wp(3),
    marginBottom: wp(1),
    color: Globalstyle.blackColor,
  },
  viewQty: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: wp(2),
    justifyContent: 'space-between',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#EFEFEF',
    borderRadius: wp(1),
    paddingHorizontal: wp(2),
    paddingVertical: wp(0.5),
    textAlign: 'center',
    fontSize: wp(3),
    width: wp(12),
  },
  btnSave: {
    backgroundColor: Globalstyle.redColor,
    alignItems: 'center',
    paddingVertical: wp(3),
    borderRadius: wp(2),
    marginTop: wp(3),
  },
  textSave: {
    color: 'white',
    fontSize: wp(3),
    fontWeight: '700',
  },
});
