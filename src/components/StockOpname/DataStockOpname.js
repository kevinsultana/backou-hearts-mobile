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
import Globalstyle from '../../style/globalstyle';
import Gap from '../Gap';
import {GlobalContext} from '../../context/GlobalContext';

export default function DataStockOpname({
  data,
  onPressLihat,
  onPressUbah,
  disableUbah,
  onRefresh,
}) {
  const formatTanggal = dateString => {
    const date = new Date(dateString);
    return {
      day: date.getDate(),
      month: date.toLocaleString('id-ID', {month: 'long'}),
      year: date.getFullYear(),
    };
  };

  const {userPrivilege} = useContext(GlobalContext);

  const privilegeStockOpname = (userPrivilege?.menus || []).find(
    menu => menu.menu_name === 'Stock Opname',
  );

  // console.log(JSON.stringify(data, null, 2));

  const renderItem = item => {
    const from = formatTanggal(item.item.ExecutionDateFrom);
    const to = formatTanggal(item.item.ExecutionDateTo);

    let fromToTanggal = '';

    if (from.month === to.month && from.year === to.year) {
      fromToTanggal = `${from.day} - ${to.day} ${from.month} ${from.year}`;
    } else if (from.month !== to.month && from.year === to.year) {
      fromToTanggal = `${from.day} ${from.month} - ${to.day} ${to.month} ${from.year}`;
    } else {
      fromToTanggal = `${from.day} ${from.month} ${from.year} - ${to.day} ${to.month} ${to.year}`;
    }

    const totalInput = parseFloat(item.item.TotalIsInputted.replace(',', ''));
    const totalItem = parseFloat(item.item.TotalItem.replace(',', ''));

    const percentageTotal = (totalInput / totalItem) * 100;

    return (
      <View style={styles.container}>
        <View style={[styles.listData, {marginBottom: wp(3)}]}>
          <Text style={[styles.textBlack, Globalstyle.text16700]}>
            {item.item.StockOpnameDocNo}
          </Text>
          <Text
            style={[
              Globalstyle.text12400,
              item.item.Status === '15' || item.item.Status === '20'
                ? {
                    //selesai
                    color: '#1CC70D',
                    backgroundColor: '#E9FFE8',
                    paddingHorizontal: wp(2),
                    paddingVertical: hp(0.5),
                    borderRadius: wp(2),
                  }
                : item.item.Status === '02' && totalInput > 0
                ? {
                    // dalam proses
                    color: '#C7540D',
                    backgroundColor: '#FFECE0',
                    paddingHorizontal: wp(2),
                    paddingVertical: hp(0.5),
                    borderRadius: wp(2),
                  }
                : {
                    // menunggu
                    color: '#18B4F6',
                    backgroundColor: '#EBF9FF',
                    paddingHorizontal: wp(2),
                    paddingVertical: hp(0.5),
                    borderRadius: wp(2),
                  },
            ]}>
            {item.item.Status === '15' || item.item.Status === '20'
              ? 'Selesai'
              : item.item.Status === '02' && totalInput > 0
              ? 'Dalam Proses'
              : 'Menunggu'}
          </Text>
        </View>
        <View style={[styles.listData]}>
          <Text
            style={[styles.textBlack, Globalstyle.text12400, {width: wp(60)}]}>
            {fromToTanggal}
          </Text>
          <Text style={[styles.textBlack, Globalstyle.text12400]}>
            {percentageTotal.toFixed(0)} %
          </Text>
        </View>
        <View style={styles.listData}>
          <Text
            style={[styles.textBlack, Globalstyle.text12400, {width: wp(70)}]}>
            {item.item.WhsCode} - {item.item.WhsGroupDesc}
          </Text>
          <Text style={[styles.textBlack, Globalstyle.text12400]}>
            {/* {Number(item.item.TotalIsInputted).toFixed(0)} /{' '}
            {Number(item.item.TotalItem).toFixed(0)} */}
            {totalInput} / {totalItem}
          </Text>
        </View>
        <View style={styles.action2}>
          <Text style={[styles.textBlack, Globalstyle.text12400]}>
            {item.item.TotalFoundQty}
          </Text>
        </View>
        <View style={styles.action1}>
          <TouchableOpacity onPress={() => onPressLihat(item)}>
            <Text style={[styles.textRed, Globalstyle.text12400]}>
              {item.item.Status === '15' ||
              item.item.Status === '20' ||
              privilegeStockOpname?.allow_update === false
                ? 'Lihat'
                : 'Ubah'}
            </Text>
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
        source={require('../../assets/empty.png')}
        style={{width: wp(40), height: wp(40), resizeMode: 'contain'}}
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
      ListFooterComponent={() => <Gap height={hp(20)} />}
      showsVerticalScrollIndicator={false}
      onRefresh={onRefresh}
      refreshing={false}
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
  action2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'flex-end',
    marginBottom: wp(2),
  },
  action1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'flex-end',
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
    marginBottom: wp(1),
  },
  container: {
    borderWidth: wp(0.25),
    borderRadius: wp(3),
    padding: wp(3),
    marginBottom: wp(3),
    borderColor: Globalstyle.borderColor,
  },
});
