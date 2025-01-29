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

export default function DataKonfirmasiItem({data, onUpdateQuantity}) {
  const [expandedItems, setExpandedItems] = useState([]);

  // console.log('data', JSON.stringify(data, null, 2));

  useEffect(() => {
    const allItemCode = data.map(item => item.ItemCode);
    setExpandedItems(allItemCode);
  }, [data]);

  const toggleExpand = id => {
    setExpandedItems(prevExpandedItems =>
      prevExpandedItems.includes(id)
        ? prevExpandedItems.filter(itemId => itemId !== id)
        : [...prevExpandedItems, id],
    );
  };

  const incrementQuantity = item => {
    if (item.SetOrder === 'True') {
      Alert.alert('Warning', 'Quantity item tidak bisa diubah');
      return;
    }

    const maxQty = Math.floor(item.SupplyQty) - Math.floor(item.PackingQty);
    const newQuantity = item.ConfirmItemQty + 1;

    if (newQuantity <= maxQty) {
      onUpdateQuantity(item.ItemCode, newQuantity);
    }
  };

  const decrementQuantity = item => {
    if (item.SetOrder === 'True') {
      Alert.alert('Warning', 'Quantity item tidak bisa diubah');
      return;
    }

    const newQuantity = item.ConfirmItemQty - 1;

    if (newQuantity >= 0) {
      onUpdateQuantity(item.ItemCode, newQuantity);
    }
  };

  const [inputValues, setInputValues] = useState({});

  useEffect(() => {
    const allItemCode = data.map(item => item.ItemCode);
    setExpandedItems(allItemCode);

    // Initialize input values
    const initialValues = data.reduce((acc, item) => {
      acc[item.ItemCode] = item.ConfirmItemQty.toFixed(2); // Format with 2 decimal points
      return acc;
    }, {});
    setInputValues(initialValues);
  }, [data]);

  const [validationTimeouts, setValidationTimeouts] = useState({});

  const handleInputChange = (text, item) => {
    const value = parseFloat(text);
    const totalQty = Math.floor(item.SupplyQty) - Math.floor(item.PackingQty);

    if (!isNaN(value)) {
      setInputValues(prev => ({
        ...prev,
        [item.ItemCode]: text,
      }));

      // Clear previous validation timeout
      if (validationTimeouts[item.ItemCode]) {
        clearTimeout(validationTimeouts[item.ItemCode]);
      }

      // Set new validation timeout
      const timeout = setTimeout(() => {
        if (value < 0 || value > totalQty) {
          // Reset input value if invalid
          setInputValues(prev => ({
            ...prev,
            [item.ItemCode]: value < 0 ? '0' : totalQty.toFixed(2),
          }));
          return;
        }

        // Call parent callback with valid value
        onUpdateQuantity(item.ItemCode, value);
      }, 1500); // 1-second delay

      setValidationTimeouts(prev => ({
        ...prev,
        [item.ItemCode]: timeout,
      }));
    }
  };
  const renderItem = ({item}) => {
    const isExpanded = expandedItems.includes(item.ItemCode);

    const totalQty = Math.floor(item.SupplyQty) - Math.floor(item.PackingQty);

    return (
      <View style={styles.card}>
        <Pressable
          onPress={() => toggleExpand(item.ItemCode)}
          style={styles.header}>
          <View>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.title}>{item.PickingListDocNo}</Text>
              <Gap width={wp(4)} />
              {/* {Math.floor(quantity) === Math.floor(item.DemandQty) && (
                <Icon name="check-circle-outline" size={wp(8)} color="green" />
              )} */}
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
              key={item.id}
              style={{
                paddingTop: wp(4),
                paddingBottom: wp(6),
                borderTopWidth: wp(0.25),
                borderTopColor: Globalstyle.borderColor,
              }}>
              <View style={{marginBottom: wp(3)}}>
                <Text style={styles.itemCode}>{item.ItemCode}</Text>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                }}>
                <View style={{flex: 1}}>
                  <Text style={styles.itemName}>{item.ItemName}</Text>
                  <Text style={styles.itemDetails}>
                    {item.LocationCode} - {item.WhCode}
                  </Text>
                </View>
                <View
                  style={{
                    alignItems: 'center',
                    flexDirection: 'row',
                  }}>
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
                        Alert.alert(
                          'Warning',
                          'Quantity item tidak bisa diubah',
                        );
                      }
                    }}>
                    <TextInput
                      style={styles.textInput}
                      keyboardType="numeric"
                      value={inputValues[item.ItemCode]}
                      onChangeText={text => handleInputChange(text, item)}
                      editable={item.SetOrder !== 'True'}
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
    width: wp(12), // Sesuaikan dengan lebar yang diinginkan
  },

  quantityTextChange: {
    fontSize: wp(3),
    fontWeight: '400',
    fontFamily: 'Roboto',
    color: Globalstyle.blackColor,
    textAlign: 'center',
    marginHorizontal: wp(2),
  },
  container: {
    flex: 1,
    padding: wp(4),
    backgroundColor: Globalstyle.whiteColor,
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
  subItem: {
    paddingVertical: wp(2),
    borderTopWidth: wp(0.25),
    borderTopColor: Globalstyle.borderColor,
    // backgroundColor: 'aqua',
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
  },
  itemDetails: {
    color: 'black',
    fontSize: wp(3),
    fontWeight: '400',
    fontFamily: 'Roboto',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: wp(1),
  },
  quantityText: {
    fontSize: wp(3),
    fontWeight: '400',
    fontFamily: 'Roboto',
    color: '#B1B1B1',
  },
  quantityDivider: {
    fontSize: wp(4),
    marginHorizontal: wp(1),
  },
});
