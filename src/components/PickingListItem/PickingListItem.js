import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {getFontFamily} from '../../../assets/fonts/helper';
import Gap from '../Gap';
import {Checkbox} from 'react-native-paper';
import Globalstyle from '../../style/globalstyle';
import {heightPercentageToDP} from 'react-native-responsive-screen';

export default function PickingListItem({data, onCheckItem, checkedItems}) {
  const renderItem = ({item, index}) => {
    const originalDate = item.PickingListDate;
    const date = new Date(originalDate);
    const day = date.getDate();
    const month = date.toLocaleString('default', {month: 'long'});
    const year = date.getFullYear();
    const formattedDate = `${day} ${month} ${year}`;

    const quantity = item.TotalPackingQty;
    const formattedQuantity = Math.floor(quantity);
    return (
      <View
        key={item.PackingListSysNo}
        style={{
          marginTop: 10,
          marginBottom: 16,
          borderWidth: 1,
          borderRadius: 10,
          borderColor: '#EFEFEF',
        }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            margin: 12,
          }}>
          <Checkbox
            color={Globalstyle.redColor}
            status={
              checkedItems.includes(item.PickingListDocNo)
                ? 'checked'
                : 'unchecked'
            }
            onPress={() => onCheckItem(item.PickingListDocNo)}
          />
          <View style={{flex: 1, marginLeft: 12}}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginBottom: 12,
              }}>
              <Text style={styles.textOrderNumber}>
                {item.PickingListDocNo}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  fontFamily: getFontFamily('Roboto'),
                  fontWeight: '400',
                  color: '#B1B1B1',
                }}>
                {formattedDate}
              </Text>
            </View>

            <View style={styles.detailContainer}>
              <Text style={styles.textDate}>{item.CustomerName}</Text>
              <Text style={styles.textDate}>{item.TotalPickingLine} Item</Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 8,
              }}>
              <Text style={styles.textDate}>
                {item.WhCode} - {item.SoDocNo}
              </Text>
              <Text style={styles.textDate}>{formattedQuantity} Quantity</Text>
            </View>
          </View>
        </View>
      </View>
    );
  };
  return (
    <View>
      <FlatList
        ListFooterComponent={<Gap height={heightPercentageToDP(35)} />}
        showsVerticalScrollIndicator={false}
        scrollEnabled
        data={data}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${item.PackingListSysNo}- ${index}`}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  btnEdit: {
    fontSize: 12,
    fontFamily: getFontFamily('Roboto'),
    fontWeight: '400',
    color: Globalstyle.redColor,
  },
  detailContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textDate: {
    fontSize: 12,
    fontFamily: getFontFamily('Roboto'),
    fontWeight: '400',
    color: 'black',
  },
  textOrderNumber: {
    fontSize: 14,
    fontfamily: getFontFamily('Roboto'),
    fontWeight: '700',
    color: 'black',
  },
});
