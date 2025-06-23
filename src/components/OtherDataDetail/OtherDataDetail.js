import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';

export default function OtherDataDetail({item, onPressLihat}) {
  const [show, setShow] = useState(false);
  //   console.log(JSON.stringify(item, null, 2));
  return (
    <View>
      <View
        style={{
          borderWidth: wp(0.25),
          borderRadius: wp(1),
          marginBottom: hp(1),
        }}>
        <TouchableOpacity
          onPress={() => setShow(!show)}
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingVertical: hp(0.5),
            paddingHorizontal: wp(2),
            borderBottomWidth: show ? wp(0.25) : 0,
          }}>
          <Text style={[Globalstyle.text12700, styles.textBlack]}>
            {item.WarehouseCode} - {item.WarehouseGroupDesc}
          </Text>
          <Icon
            name={show ? 'chevron-up' : 'chevron-down'}
            size={wp(6)}
            color="black"
          />
        </TouchableOpacity>
        {show && (
          <View
            style={{
              paddingHorizontal: wp(2),
              paddingTop: hp(2),
            }}>
            <View style={styles.container}>
              <Text style={[styles.properties, styles.textBlack]}>
                Kode Lokasi
              </Text>
              <Text style={[styles.value, styles.textBlack]}>
                {item.LocationCode}
              </Text>
            </View>
            <View style={styles.container}>
              <Text style={[styles.properties, styles.textBlack]}>Item</Text>
              <Text style={[styles.value, styles.textBlack]}>
                {item.ItemCode} - {item.ItemName}
              </Text>
            </View>
            <View style={{alignItems: 'flex-end', marginBottom: hp(1)}}>
              <TouchableOpacity
                onPress={() => onPressLihat(item)}
                style={{
                  borderWidth: wp(0.25),
                  borderRadius: wp(1),
                  paddingVertical: hp(0.5),
                  paddingHorizontal: wp(2),
                }}>
                <Text style={[Globalstyle.text12400, styles.textBlack]}>
                  Lihat detail
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: hp(2),
  },
  properties: [Globalstyle.text12400, {width: wp(27)}],
  value: [Globalstyle.text12700, {width: wp(50)}],
  textBlack: {
    color: Globalstyle.blackColor,
  },
});
