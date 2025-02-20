import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Gap from '../Gap';
import {Checkbox} from 'react-native-paper';
import Globalstyle from '../../style/globalstyle';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Toast from 'react-native-toast-message';
import {Image} from 'react-native-svg';

export default function PickingListItem({
  data,
  onCheckItem,
  checkedItems,
  onRefresh,
}) {
  // console.log(JSON.stringify(data, null, 2));

  const filterDataQty = data.filter(item => {
    const quantity =
      Math.floor(item.TotalSupplyQty) -
      Math.floor(item.TotalPackingQty) -
      Math.floor(item.TotalReturnQty);
    return quantity > 0;
  });
  const [activeSoDocNo, setActiveSoDocNo] = useState(null);

  const renderItem = ({item, index}) => {
    const originalDate = item.PickingListDate;
    const date = new Date(originalDate);
    const day = date.getDate();
    const month = date.toLocaleString('default', {month: 'long'});
    const year = date.getFullYear();
    const formattedDate = `${day} ${month} ${year}`;

    const quantity =
      Math.floor(item.TotalSupplyQty) -
      Math.floor(item.TotalPackingQty) -
      Math.floor(item.TotalReturnQty);
    const formattedQuantity = quantity;

    const handleCheckBoxPress = () => {
      // onCheckItem(item.PickingListDocNo);
      if (checkedItems.includes(item.PickingListDocNo)) {
        const remainingCheckedItems = checkedItems.filter(
          docNo => docNo !== item.PickingListDocNo,
        );
        if (remainingCheckedItems.length === 0) {
          setActiveSoDocNo(null);
        }
        onCheckItem(item.PickingListDocNo);
      } else {
        if (!activeSoDocNo || activeSoDocNo === item.SoDocNo) {
          setActiveSoDocNo(item.SoDocNo);
          onCheckItem(item.PickingListDocNo);
        } else {
          Toast.show({
            type: 'error',
            text1: 'Validasi Gagal',
            text2: 'Nomor Picking List harus berasal dari Nomor SO yang sama',
          });
        }
      }
    };

    return (
      <View
        key={item.PackingListSysNo}
        style={{
          marginTop: wp(2),
          marginBottom: wp(3),
          borderWidth: 1,
          borderRadius: wp(2.5),
          borderColor: Globalstyle.borderColor,
        }}>
        <TouchableOpacity onPress={() => handleCheckBoxPress()}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              margin: wp(3),
            }}>
            <Checkbox
              disabled={formattedQuantity === 0}
              color={Globalstyle.redColor}
              status={
                checkedItems.includes(item.PickingListDocNo)
                  ? 'checked'
                  : 'unchecked'
              }
              onPress={handleCheckBoxPress}
            />
            <View style={{flex: 1, marginLeft: wp(3)}}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginBottom: wp(3),
                }}>
                <Text style={styles.textOrderNumber}>
                  {item.PickingListDocNo}
                </Text>
                <Text
                  style={{
                    fontSize: wp(3),
                    fontFamily: 'Roboto',
                    fontWeight: '400',
                    color: Globalstyle.placeholderTextColor,
                  }}>
                  {formattedDate}
                </Text>
              </View>

              <View style={styles.detailContainer}>
                <Text style={styles.textCustomer}>
                  {item.TransactionName} - {item.CustomerName}
                </Text>
                <Text style={styles.textDate}>{item.OutstandingItem} Item</Text>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: wp(2),
                }}>
                <Text style={styles.textDate}>
                  {item.WhCode} - {item.SoDocNo}
                </Text>
                <Text style={styles.textDate}>
                  {Number(item.OutstandingQty)} Qty
                </Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  const ListEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Image
        source={require('../../assets/empty.png')}
        style={styles.emptyImage}
      />
      <Text style={styles.emptyText}>Data Belum Tersedia</Text>
      <Text style={styles.emptyText}>
        Silakan Buat Picking List Terlebih Dahulu
      </Text>
    </View>
  );

  return (
    <View>
      <FlatList
        ListFooterComponent={<Gap height={hp(35)} />}
        showsVerticalScrollIndicator={false}
        scrollEnabled
        data={filterDataQty}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${item.PackingListSysNo}- ${index}`}
        refreshing={false}
        onRefresh={onRefresh}
        ListEmptyComponent={ListEmptyComponent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: hp(66),
    // backgroundColor: 'red',
  },
  emptyImage: {
    width: wp(50),
    height: hp(20),
    resizeMode: 'cover',
  },
  emptyText: {
    fontSize: hp(1.6),
    fontFamily: 'Roboto',
    textAlign: 'center',
    color: Globalstyle.blackColor,
  },
  textCustomer: {
    fontSize: wp(3),
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: Globalstyle.blackColor,
    marginRight: wp(3),
    width: wp(50),
  },
  detailContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textDate: {
    fontSize: wp(3),
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: Globalstyle.blackColor,
  },
  textOrderNumber: {
    fontSize: wp(3.5),
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: Globalstyle.blackColor,
  },
});
