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
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';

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
                    <Icon
                      name="minus-circle-outline"
                      size={wp(3.5)}
                      color="black"
                    />
                  </TouchableOpacity>
                  <Text style={styles.quantityTextChange}>
                    {Math.floor(quantity)}
                  </Text>
                  <TouchableOpacity onPress={() => incrementQuantity(item)}>
                    <Icon
                      name="plus-circle-outline"
                      size={wp(3.5)}
                      color="black"
                    />
                  </TouchableOpacity>
                  <Gap width={wp(2)} />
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
