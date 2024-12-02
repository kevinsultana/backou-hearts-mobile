import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';

export default function ListFilter() {
  return (
    <View>
      <TouchableOpacity style={{marginVertical: hp(1)}}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Text
            style={{
              fontWeight: '400',
              color: 'black',
              fontSize: hp(2),
              fontFamily: 'Roboto',
            }}>
            Nomor Packing
          </Text>
          <View
            style={{
              width: wp(4),
              height: wp(4),
              borderWidth: 1,
              borderRadius: 20,
              borderColor: Globalstyle.redColor,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <View
              style={{
                padding: wp(1),
                backgroundColor: Globalstyle.redColor,
                borderRadius: 10,
              }}
            />
          </View>
        </View>
      </TouchableOpacity>
      <TouchableOpacity style={{marginVertical: hp(1)}}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Text
            style={{
              fontWeight: '400',
              color: 'black',
              fontSize: hp(2),
              fontFamily: 'Roboto',
            }}>
            Nama Customer
          </Text>
          <View
            style={{
              width: wp(4),
              height: wp(4),
              borderWidth: 1,
              borderRadius: 20,
              borderColor: Globalstyle.redColor,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <View
              style={{
                padding: wp(1),
                backgroundColor: Globalstyle.redColor,
                borderRadius: 10,
              }}
            />
          </View>
        </View>
      </TouchableOpacity>
      <TouchableOpacity style={{marginVertical: hp(1)}}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <Text
            style={{
              fontWeight: '400',
              color: 'black',
              fontSize: hp(2),
              fontFamily: 'Roboto',
            }}>
            Tanggal Packing
          </Text>
          <View
            style={{
              width: wp(4),
              height: wp(4),
              borderWidth: 1,
              borderRadius: 20,
              borderColor: Globalstyle.redColor,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <View
              style={{
                padding: wp(1),
                backgroundColor: Globalstyle.redColor,
                borderRadius: 10,
              }}
            />
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({});
