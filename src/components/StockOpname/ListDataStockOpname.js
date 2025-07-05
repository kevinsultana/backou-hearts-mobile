import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import Icon1 from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';
import Gap from '../Gap';

export default function ListDataStockOpname({
  data,
  onPressEdit,
  LihatData,
  onPressDone,
  onPressLihat,
}) {
  const formatTanggal = tanggalString => {
    const bulanID = [
      'Januari',
      'Februari',
      'Maret',
      'April',
      'Mei',
      'Juni',
      'Juli',
      'Agustus',
      'September',
      'Oktober',
      'November',
      'Desember',
    ];

    const dateObj = new Date(tanggalString);
    const tanggal = dateObj.getDate();
    const bulan = bulanID[dateObj.getMonth()];
    const tahun = dateObj.getFullYear();

    return `${tanggal} ${bulan} ${tahun}`;
  };

  const renderItem = (item, index) => (
    <TouchableOpacity
      onPress={() => onPressEdit(item.index)}
      style={styles.container}>
      <View style={[styles.listData]}>
        <Text style={[styles.textBlack, Globalstyle.text16700]}>
          {item.item.LocationCode}
        </Text>
        <TouchableOpacity onPress={() => onPressEdit(item.index)}>
          {LihatData === false ? (
            <Icon1
              name={'chevron-right'}
              size={hp(2.5)}
              color={Globalstyle.redColor}
            />
          ) : (
            <Icon
              name={
                item.item.IsInputted === '0'
                  ? 'pencil'
                  : 'checkmark-circle-outline'
              }
              size={hp(2.5)}
              color={Globalstyle.redColor}
            />
          )}
        </TouchableOpacity>
      </View>
      <View style={[styles.listData, {marginBottom: wp(2)}]}>
        <Text
          style={[
            styles.textBlack,
            LihatData === false ? Globalstyle.text14400 : Globalstyle.text12400,
            {width: wp(75)},
          ]}>
          {item.item.ItemCode} - {item.item.ItemName}
        </Text>
      </View>
      {LihatData === false && (
        <View
          style={[
            styles.listData,
            {marginBottom: wp(2), flexDirection: 'column'},
          ]}>
          <Text
            style={[styles.textBlack, Globalstyle.text12400, {width: wp(70)}]}>
            Terakhir Diperbarui:
          </Text>
          <Text
            style={[styles.textBlack, Globalstyle.text12400, {width: wp(70)}]}>
            {formatTanggal(item.item.ChangeDatetimeItem)} -{' '}
            {item.item.ChangeUserNameItem}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );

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
      <Text style={Globalstyle.text12400}>Data Belum Tersedia</Text>
    </View>
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      ListEmptyComponent={ListEmptyComponent}
      ListFooterComponent={() => <Gap height={hp(30)} />}
      showsVerticalScrollIndicator={false}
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
    borderBottomWidth: wp(0.25),
    padding: wp(1),
    marginBottom: wp(4),
    borderColor: Globalstyle.borderColor,
  },
});
