import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useContext} from 'react';
import Gap from '../Gap';
import Globalstyle from '../../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {GlobalContext} from '../../context/GlobalContext';

export default function PackingListItem({
  data,
  onPressLihat,
  onPressUbah,
  onRefresh,
}) {
  // console.log('data', JSON.stringify(data, null, 2));
  const {userPrivilege} = useContext(GlobalContext);

  const privilegePacking = userPrivilege?.menus.find(
    menu => menu.menu_name === 'Packing',
  );

  const renderItem = ({item}) => {
    const originalDate = item.PackListDate;
    const date = new Date(originalDate);
    const day = date.getDate();
    const month = date.toLocaleString('default', {month: 'long'});
    const year = date.getFullYear();
    const formattedDate = `${day} ${month} ${year}`;

    const quantity = item.TotalQtyPack;
    const formattedQuantity = parseFloat(quantity);

    return (
      <View
        style={{
          marginTop: hp(1.5),
          padding: hp(1.5),
          borderWidth: 1,
          borderRadius: wp(2.5),
          borderColor: Globalstyle.borderColor,
          backgroundColor: Globalstyle.whiteColor,
          elevation: 1,
        }}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <Text style={styles.textOrderNumber}>{item.PackListDocNo}</Text>
          <Text
            style={{
              fontSize: hp(1.5),
              fontFamily: 'Roboto',
              fontWeight: '400',
              color:
                item.Deliverystatus === 'DLV'
                  ? Globalstyle.greenColor
                  : Globalstyle.blueColor,
              backgroundColor:
                item.Deliverystatus === 'DLV'
                  ? Globalstyle.greenColorBG
                  : Globalstyle.blueColorBG,
              paddingHorizontal: wp(2),
              paddingVertical: hp(0.5),
              borderRadius: 4,
            }}>
            {item.Deliverystatus === 'DLV' ? 'Selesai' : 'Menunggu Pengiriman'}
          </Text>
        </View>

        <Gap height={8} />

        <Text style={styles.textDate}>{formattedDate}</Text>

        <View style={styles.detailContainer}>
          <Text style={[styles.textDate, {width: wp(55)}]}>
            {item.CustomerName}
          </Text>
          <Text style={styles.textDate}>{item.TotalPackListLine} Item</Text>
        </View>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <Text style={[styles.textDate, {width: wp(45)}]}>
            {item.DlvrCp} - {item.DlvrPhoneNo}
          </Text>
          <Text style={styles.textDate}>{formattedQuantity} Qty</Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            // width: wp(20),
            justifyContent: 'space-between',
            alignSelf: 'flex-end',
            marginTop: hp(1.5),
          }}>
          {privilegePacking.allow_update === false ? null : (
            <>
              {item.Deliverystatus !== 'DLV' && (
                <TouchableOpacity onPress={() => onPressUbah(item)}>
                  <Text style={styles.btnEdit}>Ubah</Text>
                </TouchableOpacity>
              )}
            </>
          )}
          <Gap width={wp(5)} />
          <TouchableOpacity onPress={() => onPressLihat(item)}>
            <Text style={styles.btnEdit}>Lihat</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const ListEmptyComponent = () => {
    return (
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          height: hp(66),
        }}>
        <Image
          source={require('../../assets/empty.png')}
          style={{
            width: wp(50),
            height: hp(20),
            resizeMode: 'cover',
          }}
        />
        <Text
          style={{
            fontSize: hp(1.6),
            fontFamily: 'Roboto',
            fontWeight: '400',
            textAlign: 'center',
            color: Globalstyle.blackColor,
          }}>
          Data Belum Tersedia,
        </Text>
        <Text
          style={{
            fontSize: hp(1.6),
            fontFamily: 'Roboto',
            fontWeight: '400',
            textAlign: 'center',
            color: Globalstyle.blackColor,
          }}>
          Silakan Buat Item Packing Terlebih Dahulu
        </Text>
      </View>
    );
  };

  return (
    <View>
      <FlatList
        ListFooterComponent={<Gap height={hp(15)} />}
        showsVerticalScrollIndicator={false}
        scrollEnabled
        data={data}
        renderItem={renderItem}
        key={item => item.id}
        ListEmptyComponent={ListEmptyComponent}
        refreshing={false}
        onRefresh={onRefresh}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  btnEdit: {
    fontSize: hp(1.5),
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: Globalstyle.redColor,
  },
  detailContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp(1.3),
  },
  textDate: {
    fontSize: hp(1.5),
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: 'black',
  },
  textOrderNumber: {
    fontSize: hp(2),
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: 'black',
  },
});
