import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Pressable,
} from 'react-native';
import React, {useState} from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Gap from '../Gap';
import {heightPercentageToDP} from 'react-native-responsive-screen';

export default function DataKonfirmasiItem({data, onUpdateQuantity}) {
  const [expandedItems, setExpandedItems] = useState([]);
  const [quantities, setQuantities] = useState(
    data.reduce((acc, item) => {
      acc[item.PickingListSysNo] = item.TotalDemandQty;
      return acc;
    }, {}),
  );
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
        [item.PickingListSysNo]: newQuantity,
      };

      // Panggil callback untuk memperbarui data di parent
      const updatedItem = {
        ...item,
        updatedQty: newQuantity,
      };
      onUpdateQuantity(updatedItem);

      return updatedQuantities;
    });
  };

  const incrementQuantity = item => {
    const newQuantity = Math.min(
      quantities[item.PickingListSysNo] + 1,
      item.TotalDemandQty, // Batas atas
    );
    updateQuantity(item, newQuantity);
  };

  const decrementQuantity = item => {
    const newQuantity = Math.max(
      quantities[item.PickingListSysNo] - 1,
      0, // Batas bawah
    );
    updateQuantity(item, newQuantity);
  };

  const renderItem = ({item}) => {
    const isExpanded = expandedItems.includes(item.PickingListSysNo);
    const quantity = quantities[item.PickingListSysNo];

    return (
      <View style={styles.card}>
        <Pressable
          onPress={() => toggleExpand(item.PickingListSysNo)}
          style={styles.header}>
          <View>
            <Text style={styles.title}>{item.PickingListDocNo}</Text>
            <View style={{flexDirection: 'row'}}>
              <Text style={styles.endUser}>{item.TransactionName} </Text>
              <Text style={styles.endUser}> - </Text>
              <Text style={styles.endUser}> {item.CustomerName}</Text>
            </View>
          </View>
          <Icon
            name={isExpanded ? 'chevron-up' : 'chevron-down'}
            size={24}
            color="red"
          />
        </Pressable>
        {isExpanded && (
          <View style={styles.content}>
            <View
              key={item.id}
              style={{
                paddingTop: 16,
                paddingBottom: 24,
                borderTopWidth: 1,
                borderTopColor: '#DDD',
              }}>
              <View style={{marginBottom: 12}}>
                <Text style={styles.itemCode}>{item.SoSysNo}</Text>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                }}>
                <View style={{flex: 1}}>
                  <Text style={styles.itemName}>{item.WhGroupDesc}</Text>
                  <Text style={styles.itemDetails}>{item.WhCode}</Text>
                </View>
                <View
                  style={{
                    alignItems: 'flex-end',
                    flexDirection: 'row',
                  }}>
                  <TouchableOpacity onPress={() => decrementQuantity(item)}>
                    <Icon name="minus-circle-outline" size={15} color="black" />
                  </TouchableOpacity>
                  <Text style={styles.quantityTextChange}>
                    {Math.floor(quantity)}
                  </Text>
                  <TouchableOpacity onPress={() => incrementQuantity(item)}>
                    <Icon name="plus-circle-outline" size={15} color="black" />
                  </TouchableOpacity>
                  <Gap width={8} />
                  <Text style={styles.quantityText}>of </Text>
                  <Text style={styles.quantityText}>
                    {Math.floor(item.TotalDemandQty)}
                  </Text>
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
        keyExtractor={item => item.PickingListSysNo}
        ListFooterComponent={() => <Gap height={heightPercentageToDP(35)} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  quantityTextChange: {
    fontSize: 12,
    fontWeight: '400',
    fontFamily: 'Roboto',
    color: '#000000',
    textAlign: 'center',
    marginHorizontal: 8,
  },
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  card: {
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
    marginVertical: 8,
    padding: 16,
    borderWidth: 1,
    borderRadius: 5,
    borderColor: '#EFEFEF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontWeight: '700',
    fontSize: 14,
    fontFamily: 'Roboto',
    color: 'black',
  },
  endUser: {
    marginTop: 12,
    color: 'black',
    fontSize: 12,
    fontWeight: '400',
    fontFamily: 'Roboto',
  },
  content: {
    marginTop: 10,
  },
  subItem: {
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#DDD',
    backgroundColor: 'aqua',
  },
  itemCode: {
    fontWeight: '700',
    fontSize: 14,
    fontFamily: 'Roboto',
    color: 'black',
  },
  itemName: {
    color: 'black',
    fontSize: 12,
    fontWeight: '400',
    fontFamily: 'Roboto',
    marginBottom: 8,
  },
  itemDetails: {
    color: 'black',
    fontSize: 12,
    fontWeight: '400',
    fontFamily: 'Roboto',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  quantityText: {
    fontSize: 12,
    fontWeight: '400',
    fontFamily: 'Roboto',
    color: '#B1B1B1',
  },
  quantityDivider: {
    fontSize: 16,
    marginHorizontal: 4,
  },
});
