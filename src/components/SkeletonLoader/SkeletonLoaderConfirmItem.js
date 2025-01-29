import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function SkeletonLoaderConfirmItem() {
  return (
    <SkeletonPlaceholder>
      <View
        style={{
          borderWidth: 2,
          borderRadius: wp(2),
          marginBottom: wp(4),
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            margin: wp(2),
          }}>
          <View>
            <View style={{width: wp(35), height: wp(5)}} />
            <View style={{width: wp(40), height: wp(5), marginTop: wp(2)}} />
          </View>
          <View
            style={{
              width: wp(5),
              height: wp(5),
              borderRadius: wp(10),
              marginRight: wp(3),
            }}
          />
        </View>
        <View style={{height: wp(0.5), marginHorizontal: wp(2)}} />
        <View
          style={{
            marginLeft: wp(2),
            marginTop: wp(2),
            height: wp(5),
            width: wp(22),
          }}
        />
        <View style={{margin: wp(2), height: wp(5), width: wp(30)}} />
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: wp(3),
          }}>
          <View style={{marginLeft: wp(2), height: wp(5), width: wp(27)}} />
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <View style={{width: wp(3), height: wp(3)}} />
            <View
              style={{width: wp(3), height: wp(3), marginHorizontal: wp(1)}}
            />
            <View style={{width: wp(3), height: wp(3)}} />
            <View
              style={{
                marginLeft: wp(3),
                marginRight: wp(2),
                width: wp(8),
                height: wp(3),
              }}
            />
          </View>
        </View>
      </View>
      <View
        style={{
          borderWidth: 2,
          borderRadius: wp(2),
          marginBottom: wp(4),
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            margin: wp(2),
          }}>
          <View>
            <View style={{width: wp(35), height: wp(5)}} />
            <View style={{width: wp(40), height: wp(5), marginTop: wp(2)}} />
          </View>
          <View
            style={{
              width: wp(5),
              height: wp(5),
              borderRadius: wp(10),
              marginRight: wp(3),
            }}
          />
        </View>
        <View style={{height: wp(0.5), marginHorizontal: wp(2)}} />
        <View
          style={{
            marginLeft: wp(2),
            marginTop: wp(2),
            height: wp(5),
            width: wp(22),
          }}
        />
        <View style={{margin: wp(2), height: wp(5), width: wp(30)}} />
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: wp(3),
          }}>
          <View style={{marginLeft: wp(2), height: wp(5), width: wp(27)}} />
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <View style={{width: wp(3), height: wp(3)}} />
            <View
              style={{width: wp(3), height: wp(3), marginHorizontal: wp(1)}}
            />
            <View style={{width: wp(3), height: wp(3)}} />
            <View
              style={{
                marginLeft: wp(3),
                marginRight: wp(2),
                width: wp(8),
                height: wp(3),
              }}
            />
          </View>
        </View>
      </View>
      <View
        style={{
          borderWidth: 2,
          borderRadius: wp(2),
          marginBottom: wp(4),
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            margin: wp(2),
          }}>
          <View>
            <View style={{width: wp(35), height: wp(5)}} />
            <View style={{width: wp(40), height: wp(5), marginTop: wp(2)}} />
          </View>
          <View
            style={{
              width: wp(5),
              height: wp(5),
              borderRadius: wp(10),
              marginRight: wp(3),
            }}
          />
        </View>
        <View style={{height: wp(0.5), marginHorizontal: wp(2)}} />
        <View
          style={{
            marginLeft: wp(2),
            marginTop: wp(2),
            height: wp(5),
            width: wp(22),
          }}
        />
        <View style={{margin: wp(2), height: wp(5), width: wp(30)}} />
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: wp(3),
          }}>
          <View style={{marginLeft: wp(2), height: wp(5), width: wp(27)}} />
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <View style={{width: wp(3), height: wp(3)}} />
            <View
              style={{width: wp(3), height: wp(3), marginHorizontal: wp(1)}}
            />
            <View style={{width: wp(3), height: wp(3)}} />
            <View
              style={{
                marginLeft: wp(3),
                marginRight: wp(2),
                width: wp(8),
                height: wp(3),
              }}
            />
          </View>
        </View>
      </View>
    </SkeletonPlaceholder>
  );
}

const styles = StyleSheet.create({});
