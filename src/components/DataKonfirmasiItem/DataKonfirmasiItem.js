import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Pressable,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Gap from '../Gap';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';

export default function DataKonfirmasiItem({data, onUpdateQuantity}) {
  const [expandedItems, setExpandedItems] = useState([]);

  const [quantities, setQuantities] = useState(
    data.reduce((acc, item) => {
      acc[item.ItemCode] = Number(item.DemandQty) || 0;
      return acc;
    }, {}),
  );

  useEffect(() => {
    if (data && data.length > 0) {
      setExpandedItems(data.map(item => item.ItemCode));
      setQuantities(
        data.reduce((acc, item) => {
          const maxQuantity =
            Math.floor(item.SupplyQty) - Math.floor(item.PackingQty);
          acc[item.ItemCode] = maxQuantity;
          return acc;
        }, {}),
      );
    }
  }, [data]);

  const toggleExpand = id => {
    setExpandedItems(prevExpandedItems =>
      prevExpandedItems.includes(id)
        ? prevExpandedItems.filter(itemId => itemId !== id)
        : [...prevExpandedItems, id],
    );
  };
  const updateQuantity = (item, newQuantity) => {
    setQuantities(prevQuantities => {
      const updatedQuantities = {
        ...prevQuantities,
        [item.ItemCode]: newQuantity,
      };

      const updatedItem = {
        ...item,
        ConfirmItemQty: newQuantity,
      };
      if (onUpdateQuantity) {
        onUpdateQuantity(updatedItem);
      }
      if (Math.floor(newQuantity) >= Math.floor(item.DemandQty)) {
        setExpandedItems(prevExpandedItems =>
          prevExpandedItems.filter(expandedId => expandedId !== item.ItemCode),
        );
      }
      return updatedQuantities;
    });
  };

  const incrementQuantity = item => {
    const currentQuantity = Number(quantities[item.ItemCode]) || 0;
    const maxQuantity = Number(item.SupplyQty) - Number(item.PackingQty) || 0;

    const newQuantity = Math.min(currentQuantity + 1, maxQuantity);
    updateQuantity(item, newQuantity);
  };

  const decrementQuantity = item => {
    const currentQuantity = Number(quantities[item.ItemCode]) || 0;

    const newQuantity = Math.max(currentQuantity - 1, 0);
    updateQuantity(item, newQuantity);
  };

  const groupByPickingListDocNo = data => {
    const groupedData = {};
    data.forEach(item => {
      if (!groupedData[item.PickingListDocNo]) {
        groupedData[item.PickingListDocNo] = [];
      }
      groupedData[item.PickingListDocNo].push(item);
    });
    return Object.keys(groupedData).map(key => ({
      PickingListDocNo: key,
      items: groupedData[key],
    }));
  };

  const groupedData = groupByPickingListDocNo(data);

  // console.log('groupedData', JSON.stringify(groupedData, null, 2));

  const renderItem = ({item}) => {
    const isExpanded = expandedItems.includes(item.ItemCode);

    const totalQty = Math.floor(item.SupplyQty) - Math.floor(item.PackingQty);
    const quantity = quantities[item.ItemCode] || 0;

    // console.log(totalQty);
    // item.quantity = 0 maka jgn di tampilkan di flatlistnya

    return (
      <View style={styles.card}>
        <Pressable
          onPress={() => toggleExpand(item.ItemCode)}
          style={styles.header}>
          <View>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text style={styles.title}>{item.PickingListDocNo}</Text>
              <Gap width={wp(4)} />
              {Math.floor(quantity) === Math.floor(item.DemandQty) && (
                <Icon name="check-circle-outline" size={wp(8)} color="green" />
              )}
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
                    alignItems: 'flex-end',
                    flexDirection: 'row',
                  }}>
                  <TouchableOpacity
                    onPress={() => decrementQuantity(item)}
                    // onPressIn={() => handleDecrrement(item)}
                    // onPressOut={stopAutoUpdate}
                  >
                    <Icon
                      name="minus-circle-outline"
                      size={wp(4)}
                      color="black"
                    />
                  </TouchableOpacity>
                  <Text style={styles.quantityTextChange}>
                    {Math.floor(quantity)}
                  </Text>
                  <TouchableOpacity
                    onPress={() => incrementQuantity(item)}
                    // onPressIn={() => handleIncrement(item)}
                    // onPressOut={stopAutoUpdate}
                  >
                    <Icon
                      name="plus-circle-outline"
                      size={wp(4)}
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
        ListFooterComponent={() => <Gap height={wp(70)} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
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
