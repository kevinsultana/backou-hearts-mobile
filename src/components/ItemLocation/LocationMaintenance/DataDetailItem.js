import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Globalstyle from '../../../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function DataDetailItem({data}) {
  const formatChangeDatetime = datetime => {
    const date = new Date(datetime.replace(' ', 'T'));
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  };

  const formattedDate = formatChangeDatetime(data.ChangeDatetime);

  // console.log(JSON.stringify(data, null, 2));
  return (
    <>
      <View style={styles.container}>
        <Text style={[styles.properties, styles.textBlack]}>Kode Gudang</Text>
        <Text style={[styles.value, styles.textBlack]}>
          {data.WarehouseCode}
        </Text>
      </View>

      {/* 2 */}
      <View style={styles.container}>
        <Text style={[styles.properties, styles.textBlack]}>Nama Gudang</Text>
        <Text style={[styles.value, styles.textBlack]}>
          {data.WarehouseName}
        </Text>
      </View>

      {/* 3 */}
      <View style={styles.container}>
        <Text style={[styles.properties, styles.textBlack]}>Kode Lokasi</Text>
        <Text style={[styles.value, styles.textBlack]}>
          {data.LocationCode}
        </Text>
      </View>

      {/* 4 */}
      <View style={styles.container}>
        <Text style={[styles.properties, styles.textBlack]}>Item</Text>
        <Text style={[styles.value, styles.textBlack]}>
          {data.ItemName ? (
            `${data.ItemCode} - ${data.ItemName}`
          ) : (
            <Text
              style={[
                Globalstyle.text12400,
                {color: Globalstyle.placeholderTextColor},
              ]}>
              -
            </Text>
          )}
        </Text>
      </View>

      {/* 5 */}
      <View style={styles.container}>
        <Text style={[styles.properties, styles.textBlack]}>Qty on Hand</Text>
        <Text style={[styles.value, styles.textBlack]}>
          {data.ItemName ? (
            Number(data.QtyOnHand).toFixed(2)
          ) : (
            <Text
              style={[
                Globalstyle.text12400,
                {color: Globalstyle.placeholderTextColor},
              ]}>
              -
            </Text>
          )}
        </Text>
      </View>

      <View style={styles.container}>
        <Text style={[styles.properties, styles.textBlack]}>Qty Available</Text>
        <Text style={[styles.value, styles.textBlack]}>
          {data.ItemName ? (
            Number(data.QtyAvailable).toFixed(2)
          ) : (
            <Text
              style={[
                Globalstyle.text12400,
                {color: Globalstyle.placeholderTextColor},
              ]}>
              -
            </Text>
          )}
        </Text>
      </View>

      {/* 6 */}
      <View style={styles.container}>
        <Text style={[styles.properties, styles.textBlack]}>Moving Code</Text>
        <Text style={[styles.value, styles.textBlack]}>
          {data.ItemName ? (
            <Text>
              MC {data.MovingCode} - {data.MovingCodeDesc}
            </Text>
          ) : (
            <Text
              style={[
                Globalstyle.text12400,
                {color: Globalstyle.placeholderTextColor},
              ]}>
              -
            </Text>
          )}
        </Text>
      </View>

      {/* 7 */}
      <View style={styles.container}>
        <Text style={[styles.properties, styles.textBlack]}>Item Grading</Text>
        <Text style={[styles.value, styles.textBlack]}>
          {data.ItemName ? (
            <Text>
              {data.FinalGrading && data.StockStrategyDesc
                ? `${data.FinalGrading} - ${data.StockStrategyDesc}`
                : `Tidak Tersedia`}
            </Text>
          ) : (
            <Text
              style={[
                Globalstyle.text12400,
                {color: Globalstyle.placeholderTextColor},
              ]}>
              -
            </Text>
          )}
        </Text>
      </View>

      {/* 8 */}
      <View style={{flexDirection: 'row'}}>
        <Text style={[styles.properties, styles.textBlack]}>
          Terakhir Diubah
        </Text>
        <Text style={[styles.value, styles.textBlack]}>{formattedDate}</Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: hp(2),
  },
  properties: [Globalstyle.text12400, {width: wp(30)}],
  value: [Globalstyle.text12700, {width: wp(55)}],
  textBlack: {
    color: Globalstyle.blackColor,
  },
});
