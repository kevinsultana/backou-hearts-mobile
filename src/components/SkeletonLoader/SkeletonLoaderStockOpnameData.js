import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function SkeletonLoaderStockOpnameData() {
  return (
    <SkeletonPlaceholder enabled backgroundColor="#f2f2f2">
      <View
        style={{
          borderWidth: 2,
          borderRadius: wp(2),
          marginVertical: wp(2),
          marginHorizontal: wp(4),
        }}>
        <View
          style={{
            margin: wp(2),
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <View style={{width: wp(25), height: wp(6)}} />
          <View style={{width: wp(6), height: wp(5)}} />
        </View>
        <View
          style={{marginLeft: wp(2), marginTop: wp(2), marginBottom: wp(2)}}>
          <View style={{width: wp(50), height: wp(4)}} />
          <View style={{width: wp(50), height: wp(4), marginTop: wp(1)}} />
        </View>
      </View>
      <View
        style={{
          borderWidth: 2,
          borderRadius: wp(2),
          marginHorizontal: wp(4),
          marginBottom: wp(2),
        }}>
        <View
          style={{
            margin: wp(2),
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <View style={{width: wp(25), height: wp(6)}} />
          <View style={{width: wp(6), height: wp(5)}} />
        </View>
        <View
          style={{marginLeft: wp(2), marginTop: wp(2), marginBottom: wp(2)}}>
          <View style={{width: wp(50), height: wp(4)}} />
          <View style={{width: wp(50), height: wp(4), marginTop: wp(1)}} />
        </View>
      </View>
      <View
        style={{
          borderWidth: 2,
          borderRadius: wp(2),
          marginHorizontal: wp(4),
          marginBottom: wp(2),
        }}>
        <View
          style={{
            margin: wp(2),
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <View style={{width: wp(25), height: wp(6)}} />
          <View style={{width: wp(6), height: wp(5)}} />
        </View>
        <View
          style={{marginLeft: wp(2), marginTop: wp(2), marginBottom: wp(2)}}>
          <View style={{width: wp(50), height: wp(4)}} />
          <View style={{width: wp(50), height: wp(4), marginTop: wp(1)}} />
        </View>
      </View>
      <View
        style={{
          borderWidth: 2,
          borderRadius: wp(2),
          marginHorizontal: wp(4),
          marginBottom: wp(2),
        }}>
        <View
          style={{
            margin: wp(2),
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <View style={{width: wp(25), height: wp(6)}} />
          <View style={{width: wp(6), height: wp(5)}} />
        </View>
        <View
          style={{marginLeft: wp(2), marginTop: wp(2), marginBottom: wp(2)}}>
          <View style={{width: wp(50), height: wp(4)}} />
          <View style={{width: wp(50), height: wp(4), marginTop: wp(1)}} />
        </View>
      </View>
      <View
        style={{
          borderWidth: 2,
          borderRadius: wp(2),
          marginHorizontal: wp(4),
          marginBottom: wp(2),
        }}>
        <View
          style={{
            margin: wp(2),
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <View style={{width: wp(25), height: wp(6)}} />
          <View style={{width: wp(6), height: wp(5)}} />
        </View>
        <View
          style={{marginLeft: wp(2), marginTop: wp(2), marginBottom: wp(2)}}>
          <View style={{width: wp(50), height: wp(4)}} />
          <View style={{width: wp(50), height: wp(4), marginTop: wp(1)}} />
        </View>
      </View>
      <View
        style={{
          borderWidth: 2,
          borderRadius: wp(2),
          marginHorizontal: wp(4),
          marginBottom: wp(2),
        }}>
        <View
          style={{
            margin: wp(2),
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <View style={{width: wp(25), height: wp(6)}} />
          <View style={{width: wp(6), height: wp(5)}} />
        </View>
        <View
          style={{marginLeft: wp(2), marginTop: wp(2), marginBottom: wp(2)}}>
          <View style={{width: wp(50), height: wp(4)}} />
          <View style={{width: wp(50), height: wp(4), marginTop: wp(1)}} />
        </View>
      </View>
    </SkeletonPlaceholder>
  );
}

const styles = StyleSheet.create({});
