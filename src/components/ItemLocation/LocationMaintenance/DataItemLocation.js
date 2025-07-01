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
  onRefresh,
}) {
  // const newData = data.map(item => ({...item, Printed: false}));
  // console.log(JSON.stringify(data[0], null, 2));

  const {userPrivilege} = useContext(GlobalContext);

  const privilegeItemLocation = (userPrivilege?.menus || []).find(
    menu => menu.menu_name === 'Item Location',
  );

  const renderItem = item => {
    return (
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
                    borderRadius: wp(4),
                  }
                : item.item.Status === 'Label Tercetak'
                ? {
                    color: '#1CC70D',
                    backgroundColor: '#E9FFE8',
                    paddingHorizontal: wp(2),
                    paddingVertical: hp(0.5),
                    borderRadius: wp(4),
                  }
                : item.item.Status === 'Label Belum Dicetak'
                ? {
                    color: '#C7540D',
                    backgroundColor: '#FFECE0',
                    paddingHorizontal: wp(2),
                    paddingVertical: hp(0.5),
                    borderRadius: wp(4),
                  }
                : {
                    color: '#ffffff',
                    backgroundColor: '#c399ff',
                    paddingHorizontal: wp(2),
                    paddingVertical: hp(0.5),
                    borderRadius: wp(4),
                  },
            ]}>
            {item.item.Status}
          </Text>
        </View>
        <View style={[styles.listData, {marginBottom: hp(1)}]}>
          <Text style={[styles.textBlack, Globalstyle.text12400]}>
            {item.item.ItemCode} - {item.item.ItemName}
          </Text>
          <Text style={[styles.textBlack, Globalstyle.text12400]}>
            {item.item.ItemName === '' ? '' : `MC ${item.item.MovingCode}`}
          </Text>
        </View>
        <View style={styles.listData}>
          <Text style={[styles.textBlack, Globalstyle.text12400]}>
            {item.item.WarehouseCode} - {item.item.WarehouseName}
          </Text>
          <Text style={[styles.textBlack, Globalstyle.text12400]}>
            {item.item.ItemName === ''
              ? ''
              : `${Number(item.item.QtyAvailable)} Qty`}
          </Text>
        </View>
        <View style={styles.action}>
          {item.item.Status !== 'Label Diunduh' &&
            privilegeItemLocation.allow_update && (
              <TouchableOpacity onPress={() => onPressUbah(item)}>
                <Text style={[styles.textRed, Globalstyle.text12400]}>
                  Ubah
                </Text>
              </TouchableOpacity>
            )}
          <TouchableOpacity onPress={() => onPressLihat(item)}>
            <Text style={[styles.textRed, Globalstyle.text12400]}>Lihat</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const ListEmptyComponent = () => (
    <View
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        height: hp(66),
      }}>
      <Image
        source={require('../../../assets/empty.png')}
        style={{width: wp(40), height: hp(20), resizeMode: 'contain'}}
      />
      <Text style={[Globalstyle.text12400, styles.textBlack]}>
        Data Belum Tersedia
      </Text>
    </View>
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      ListEmptyComponent={ListEmptyComponent}
      showsVerticalScrollIndicator={false}
      ListFooterComponent={() => <Gap height={hp(10)} />}
      refreshing={false}
      onRefresh={onRefresh}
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
  action: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'flex-end',
    gap: wp(4),
  },
  listData: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp(1.5),
  },
  container: {
    borderWidth: wp(0.25),
    borderRadius: wp(3),
    padding: wp(3),
    marginBottom: hp(1.5),
    borderColor: Globalstyle.borderColor,
  },
});
