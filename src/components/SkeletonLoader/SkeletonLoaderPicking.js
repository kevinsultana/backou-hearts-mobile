import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Gap from '../Gap';

export default function SkeletonLoaderPicking() {
  return (
    <SkeletonPlaceholder>
      <View style={{borderWidth: 2, borderRadius: wp(2), marginBottom: wp(4)}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginHorizontal: wp(2),
          }}>
          <View style={{width: wp(5), height: wp(5)}} />
          <View style={{marginLeft: wp(4), marginVertical: wp(2)}}>
            <View style={{width: wp(45), height: wp(5)}} />
            <View
              style={{width: wp(45), height: wp(5), marginVertical: wp(2)}}
            />
            <View style={{width: wp(45), height: wp(5)}} />
          </View>
          <View style={{marginLeft: wp(7)}}>
            <View style={{width: wp(25), height: wp(5)}} />
            <View
              style={{
                alignSelf: 'flex-end',
                width: wp(12),
                height: wp(5),
                marginVertical: wp(2),
              }}
            />
            <View
              style={{alignSelf: 'flex-end', width: wp(15), height: wp(5)}}
            />
          </View>
        </View>
      </View>
      <View style={{borderWidth: 2, borderRadius: wp(2), marginBottom: wp(4)}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginHorizontal: wp(2),
          }}>
          <View style={{width: wp(5), height: wp(5)}} />
          <View style={{marginLeft: wp(4), marginVertical: wp(2)}}>
            <View style={{width: wp(45), height: wp(5)}} />
            <View
              style={{width: wp(45), height: wp(5), marginVertical: wp(2)}}
            />
            <View style={{width: wp(45), height: wp(5)}} />
          </View>
          <View style={{marginLeft: wp(7)}}>
            <View style={{width: wp(25), height: wp(5)}} />
            <View
              style={{
                alignSelf: 'flex-end',
                width: wp(12),
                height: wp(5),
                marginVertical: wp(2),
              }}
            />
            <View
              style={{alignSelf: 'flex-end', width: wp(15), height: wp(5)}}
            />
          </View>
        </View>
      </View>
      <View style={{borderWidth: 2, borderRadius: wp(2), marginBottom: wp(4)}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginHorizontal: wp(2),
          }}>
          <View style={{width: wp(5), height: wp(5)}} />
          <View style={{marginLeft: wp(4), marginVertical: wp(2)}}>
            <View style={{width: wp(45), height: wp(5)}} />
            <View
              style={{width: wp(45), height: wp(5), marginVertical: wp(2)}}
            />
            <View style={{width: wp(45), height: wp(5)}} />
          </View>
          <View style={{marginLeft: wp(7)}}>
            <View style={{width: wp(25), height: wp(5)}} />
            <View
              style={{
                alignSelf: 'flex-end',
                width: wp(12),
                height: wp(5),
                marginVertical: wp(2),
              }}
            />
            <View
              style={{alignSelf: 'flex-end', width: wp(15), height: wp(5)}}
            />
          </View>
        </View>
      </View>
      <View style={{borderWidth: 2, borderRadius: wp(2), marginBottom: wp(4)}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginHorizontal: wp(2),
          }}>
          <View style={{width: wp(5), height: wp(5)}} />
          <View style={{marginLeft: wp(4), marginVertical: wp(2)}}>
            <View style={{width: wp(45), height: wp(5)}} />
            <View
              style={{width: wp(45), height: wp(5), marginVertical: wp(2)}}
            />
            <View style={{width: wp(45), height: wp(5)}} />
          </View>
          <View style={{marginLeft: wp(7)}}>
            <View style={{width: wp(25), height: wp(5)}} />
            <View
              style={{
                alignSelf: 'flex-end',
                width: wp(12),
                height: wp(5),
                marginVertical: wp(2),
              }}
            />
            <View
              style={{alignSelf: 'flex-end', width: wp(15), height: wp(5)}}
            />
          </View>
        </View>
      </View>
      <View style={{borderWidth: 2, borderRadius: wp(2), marginBottom: wp(4)}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginHorizontal: wp(2),
          }}>
          <View style={{width: wp(5), height: wp(5)}} />
          <View style={{marginLeft: wp(4), marginVertical: wp(2)}}>
            <View style={{width: wp(45), height: wp(5)}} />
            <View
              style={{width: wp(45), height: wp(5), marginVertical: wp(2)}}
            />
            <View style={{width: wp(45), height: wp(5)}} />
          </View>
          <View style={{marginLeft: wp(7)}}>
            <View style={{width: wp(25), height: wp(5)}} />
            <View
              style={{
                alignSelf: 'flex-end',
                width: wp(12),
                height: wp(5),
                marginVertical: wp(2),
              }}
            />
            <View
              style={{alignSelf: 'flex-end', width: wp(15), height: wp(5)}}
            />
          </View>
        </View>
      </View>
    </SkeletonPlaceholder>
  );
}

const styles = StyleSheet.create({});
