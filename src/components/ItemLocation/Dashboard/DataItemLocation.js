import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useContext} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../../style/globalstyle';
import Gap from '../../Gap';
import {GlobalContext} from '../../../context/GlobalContext';

export default function DataItemLocation({
  data,
  onPressLihat,
  onPressUbah,
  disableUbah,
  onRefresh,
}) {
  // const modifiedData = data.map(item => ({...item, Printed: false}));
  // console.log(JSON.stringify(data[0], null, 2));

  // console.log(isStatusDownload(data[0]?.item));

  const {userPrivilege} = useContext(GlobalContext);

  const privilegeItemLocation = (userPrivilege?.menus || []).find(
    menu => menu.menu_name === 'Item Location',
  );

  const renderItem = item => (
    <View style={styles.container}>
      <View style={[styles.listData]}>
        <Text style={[styles.textBlack, Globalstyle.text16700]}>
          {item.item.LocationCode}
        </Text>
        <Text
          style={[
            Globalstyle.text12400,
            item.item.Status === 'Belum Ada Item'
              ? {
                  color: '#D72557',
                  backgroundColor: '#FFECF1',
                  paddingHorizontal: wp(2),
                  paddingVertical: hp(0.5),
                  borderRadius: wp(2),
                }
              : item.item.Status === 'Label Tercetak'
              ? {
                  color: '#1CC70D',
                  backgroundColor: '#E9FFE8',
                  paddingHorizontal: wp(2),
                  paddingVertical: hp(0.5),
                  borderRadius: wp(2),
                }
              : item.item.Status === 'Label Belum Dicetak'
              ? {
                  color: '#C7540D',
                  backgroundColor: '#FFECE0',
                  paddingHorizontal: wp(2),
                  paddingVertical: hp(0.5),
                  borderRadius: wp(2),
                }
              : {
                  color: '#ffffff',
                  backgroundColor: '#c399ff',
                  paddingHorizontal: wp(2),
                  paddingVertical: hp(0.5),
                  borderRadius: wp(2),
                },
          ]}>
          {item.item.Status}
        </Text>
      </View>
      <View style={[styles.listData, {marginBottom: wp(2)}]}>
        <Text
          style={[styles.textBlack, Globalstyle.text12400, {width: wp(70)}]}>
          {item.item.ItemCode} - {item.item.ItemName}
        </Text>
        <Text style={[styles.textBlack, Globalstyle.text12400]}>
          MC {item.item.MovingCode}
        </Text>
      </View>
      <View style={styles.listData}>
        <Text
          style={[styles.textBlack, Globalstyle.text12400, {width: wp(70)}]}>
          {item.item.WarehouseCode} - {item.item.WarehouseName}
        </Text>
        <Text style={[styles.textBlack, Globalstyle.text12400]}>
          {Number(item.item.QtyAvailable)} Qty
        </Text>
      </View>
      <View
        style={
          !disableUbah ||
          item.item.Status === 'Label Diunduh' ||
          privilegeItemLocation?.allow_update === false
            ? styles.action1
            : styles.action
        }>
        {!disableUbah ||
        item.item.Status === 'Label Diunduh' ||
        privilegeItemLocation?.allow_update === false ? null : (
          <TouchableOpacity onPress={() => onPressUbah(item)}>
            <Text style={[styles.textRed, Globalstyle.text12400]}>Ubah</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity onPress={() => onPressLihat(item)}>
          <Text style={[styles.textRed, Globalstyle.text12400]}>Lihat</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const ListEmptyComponent = () => (
    <View
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        height: hp(66),
      }}>
      <Image
        source={require('../../../assets/empty.png')}
        style={{width: wp(40), height: wp(40), resizeMode: 'contain'}}
      />
      <Text style={Globalstyle.text12400}>Data Belum Tersedia</Text>
    </View>
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      ListEmptyComponent={ListEmptyComponent}
      ListFooterComponent={() => <Gap height={hp(20)} />}
      refreshing={false}
      onRefresh={onRefresh}
      //   showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  textRed: {
    color: Globalstyle.redColor,
  },
  textBlack: {
    color: Globalstyle.blackColor,
  },
  action1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'flex-end',
    // width: wp(18),
  },
  action: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'flex-end',
    width: wp(18),
  },
  listData: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: wp(3),
  },
  container: {
    borderWidth: wp(0.25),
    borderRadius: wp(3),
    padding: wp(3),
    marginVertical: wp(3),
    borderColor: Globalstyle.borderColor,
  },
});
