import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Pressable,
  Alert,
  TextInput,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Gap from '../Gap';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';
import Toast from 'react-native-toast-message';

export default function DataKonfirmasiItem({data, onUpdateQuantity}) {
  const [expandedItems, setExpandedItems] = useState([]);
  const [inputValues, setInputValues] = useState({});
  const [validationTimeouts, setValidationTimeouts] = useState({});
  // console.log(JSON.stringify(data, null, 2));

  // Saat data berubah, inisialisasi expandedItems dan inputValues
  // Nilai awal TextInput di-set berdasarkan ConfirmItemQty (dikonversi ke string)
  useEffect(() => {
    const allItemCodes = data.map(item => item.ItemCode);
    setExpandedItems(allItemCodes);

    const initialValues = data.reduce((acc, item) => {
      const key = `${item.ItemCode}-${item.PickingListDocNo}`;
      // Gunakan nilai ConfirmItemQty sebagai nilai awal (dikonversi ke string)
      acc[key] =
        item.ConfirmItemQty !== undefined
          ? item.ConfirmItemQty.toFixed(2)
          : '0';
      return acc;
    }, {});
    setInputValues(initialValues);
  }, [data]);

  const toggleExpand = id => {
    setExpandedItems(prev =>
      prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id],
    );
  };

  const incrementQuantity = item => {
    if (item.SetOrder === 'True') {
      Toast.show({type: 'error', text1: 'Qty item tidak bisa diubah'});
      // Alert.alert('Warning', 'Qty item tidak bisa diubah');
      return;
    }
    const maxQty = Number(item.SupplyQty) - Number(item.PackingQty);
    const newQuantity = item.ConfirmItemQty + 1;
    const key = `${item.ItemCode}-${item.PickingListDocNo}`;
    if (newQuantity > maxQty) {
      onUpdateQuantity(item.ItemCode, item.PickingListDocNo, maxQty);
      setInputValues(prev => ({
        ...prev,
        [key]: maxQty.toString(),
      }));
    } else {
      onUpdateQuantity(item.ItemCode, item.PickingListDocNo, newQuantity);
      setInputValues(prev => ({
        ...prev,
        [key]: newQuantity.toString(),
      }));
    }
  };

  const decrementQuantity = item => {
    if (item.SetOrder === 'True') {
      Toast.show({type: 'error', text1: 'Qty item tidak bisa diubah'});
      return;
    }
    const newQuantity = item.ConfirmItemQty - 1;
    const key = `${item.ItemCode}-${item.PickingListDocNo}`;
    if (newQuantity < 0) {
      onUpdateQuantity(item.ItemCode, item.PickingListDocNo, 0);
      setInputValues(prev => ({
        ...prev,
        [key]: '0',
      }));
    } else {
      onUpdateQuantity(item.ItemCode, item.PickingListDocNo, newQuantity);
      setInputValues(prev => ({
        ...prev,
        [key]: newQuantity.toString(),
      }));
    }
  };

  const handleInputChange = (text, item) => {
    const key = `${item.ItemCode}-${item.PickingListDocNo}`;
    // Simpan nilai input secara langsung, meskipun kosong
    setInputValues(prev => ({
      ...prev,
      [key]: text,
    }));

    // Hapus timeout validasi sebelumnya jika ada
    if (validationTimeouts[key]) {
      clearTimeout(validationTimeouts[key]);
    }

    // Set timeout validasi selama 1 detik
    const timeout = setTimeout(() => {
      let value = parseFloat(text);
      const totalQty = Number(item.SupplyQty) - Number(item.PackingQty);

      // Jika input kosong atau bukan angka, anggap nilainya 0
      if (text === '' || isNaN(value)) {
        value = 0;
      }

      // Validasi: jika value < 0, set ke 0; jika value > totalQty, set ke totalQty.
      if (value < 0) {
        value = 0;
      } else if (value > totalQty) {
        value = totalQty;
      }

      // Format value menjadi 2 angka desimal
      value = parseFloat(value.toFixed(2));

      // Update inputValues dan panggil onUpdateQuantity
      setInputValues(prev => ({
        ...prev,
        [key]: value.toFixed(2),
      }));
      onUpdateQuantity(item.ItemCode, item.PickingListDocNo, value);
    }, 1000);

    setValidationTimeouts(prev => ({
      ...prev,
      [key]: timeout,
    }));
  };

  const renderItem = ({item}) => {
    const isExpanded = expandedItems.includes(item.ItemCode);
    const totalQty = Number(item.SupplyQty) - Number(item.PackingQty);
    const key = `${item.ItemCode}-${item.PickingListDocNo}`;
    return (
      <View style={styles.card}>
        <Pressable
          onPress={() => toggleExpand(item.ItemCode)}
          style={styles.header}>
          <View>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.title}>{item.PickingListDocNo}</Text>
              <Gap width={wp(4)} />
            </View>
            <View style={{flexDirection: 'row'}}>
              <Text style={styles.endUser}>{item.TransactionName} </Text>
              <Text style={styles.endUser}> - </Text>
              <Text style={styles.endUser}> {item.CustomerName}</Text>
            </View>
          </View>
          <Icon
            name={isExpanded ? 'chevron-up' : 'chevron-down'}
            size={wp(6)}
            color="red"
          />
        </Pressable>
        {isExpanded && (
          <View style={styles.content}>
            <View
              style={{
                paddingTop: wp(4),
                paddingBottom: wp(6),
                borderTopWidth: wp(0.25),
                borderTopColor: Globalstyle.borderColor,
              }}>
              <View style={{marginBottom: wp(3)}}>
                <Text style={styles.itemCode}>{item.ItemCode}</Text>
              </View>
              <View style={{flexDirection: 'row'}}>
                <View style={{flex: 1}}>
                  <Text style={styles.itemName}>{item.ItemName}</Text>
                  <Text style={styles.itemDetails}>
                    {item.LocationCode} - {item.WhCode}
                  </Text>
                </View>
                <View style={{alignItems: 'center', flexDirection: 'row'}}>
                  <TouchableOpacity onPress={() => decrementQuantity(item)}>
                    <Icon
                      name="minus-circle-outline"
                      size={wp(5)}
                      color="black"
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      if (item.SetOrder === 'True') {
                        Toast.show({
                          type: 'error',
                          text1: 'Qty item tidak bisa diubah',
                        });
                      }
                    }}>
                    <TextInput
                      style={styles.textInput}
                      keyboardType="numeric"
                      value={
                        inputValues[key] !== undefined
                          ? inputValues[key]
                          : item.ConfirmItemQty.toFixed(2)
                      }
                      onChangeText={text => handleInputChange(text, item)}
                      editable={item.SetOrder !== 'True'}
                      placeholder="0.00"
                    />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => incrementQuantity(item)}>
                    <Icon
                      name="plus-circle-outline"
                      size={wp(5)}
                      color="black"
                    />
                  </TouchableOpacity>
                  <Gap width={wp(2)} />
                  <Text style={styles.quantityText}>of </Text>
                  <Text style={styles.quantityText}>{totalQty}</Text>
                </View>
              </View>
            </View>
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
        data={data}
        renderItem={renderItem}
        keyExtractor={item => `${item.PickingListDocNo}-${item.ItemCode}`}
        ListFooterComponent={() => <Gap height={wp(20)} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  textInput: {
    borderWidth: 1,
    borderColor: '#EFEFEF',
    borderRadius: wp(1),
    paddingHorizontal: wp(2),
    paddingVertical: wp(0.25),
    textAlign: 'center',
    fontSize: wp(3),
    color: 'black',
    width: wp(12),
  },
  quantityText: {
    fontSize: wp(3),
    fontWeight: '400',
    fontFamily: 'Roboto',
    color: '#B1B1B1',
  },
  card: {
    backgroundColor: Globalstyle.bgColorCard,
    borderRadius: wp(2),
    marginVertical: wp(2),
    padding: wp(4),
    borderWidth: 1,
    borderRadius: wp(1),
    borderColor: Globalstyle.borderColor,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontWeight: '700',
    fontSize: wp(3.5),
    fontFamily: 'Roboto',
    color: 'black',
  },
  endUser: {
    marginTop: wp(3),
    color: 'black',
    fontSize: wp(3),
    fontWeight: '400',
    fontFamily: 'Roboto',
  },
  content: {
    marginTop: wp(2.5),
  },
  itemCode: {
    fontWeight: '700',
    fontSize: wp(3.5),
    fontFamily: 'Roboto',
    color: 'black',
  },
  itemName: {
    color: 'black',
    fontSize: wp(3),
    fontWeight: '400',
    fontFamily: 'Roboto',
    marginBottom: wp(2),
    width: wp(45),
  },
  itemDetails: {
    color: 'black',
    fontSize: wp(3),
    fontWeight: '400',
    fontFamily: 'Roboto',
    width: wp(45),
  },
});
