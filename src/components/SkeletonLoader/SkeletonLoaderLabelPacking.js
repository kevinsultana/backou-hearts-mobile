import {StyleSheet, View} from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function SkeletonLoaderLabelPacking() {
  return (
    <SkeletonPlaceholder enabled backgroundColor="#f2f2f2">
      <View style={{borderWidth: 2, borderRadius: wp(2), marginBottom: wp(4)}}>
        <View
          style={{
            margin: wp(2),
          }}>
          <View style={{width: wp(20), height: wp(4)}} />
          <View style={{marginTop: wp(2), width: wp(38), height: wp(4)}} />
        </View>
        <View style={{width: wp(92), height: wp(1)}} />
        <View style={{margin: wp(2)}}>
          <View
            style={{
              borderWidth: wp(0.25),
              borderRadius: wp(2),
              padding: wp(2),
            }}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <View>
                <View style={{width: wp(20), height: wp(4)}} />
                <View
                  style={{marginTop: wp(2), width: wp(50), height: wp(4)}}
                />
              </View>
              <View
                style={{
                  width: wp(0.25),
                  marginHorizontal: wp(2),
                  height: wp(10),
                }}
              />
              <View style={{marginLeft: wp(2), width: wp(25), height: wp(8)}} />
            </View>
            <View
              style={{marginVertical: wp(2), width: wp(80), height: wp(0.25)}}
            />
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <View>
                <View style={{width: wp(15), height: wp(3)}} />
                <View
                  style={{marginVertical: wp(2), width: wp(25), height: wp(3)}}
                />
                <View style={{width: wp(50), height: wp(3)}} />
                <View
                  style={{
                    marginVertical: wp(0.5),
                    width: wp(50),
                    height: wp(3),
                  }}
                />
                <View style={{width: wp(50), height: wp(3)}} />
              </View>
              <View style={{marginLeft: wp(9), alignItems: 'center'}}>
                <View style={{width: wp(15), height: wp(3)}} />
                <View
                  style={{marginVertical: wp(2), width: wp(20), height: wp(18)}}
                />
                <View style={{width: wp(20), height: wp(3)}} />
              </View>
            </View>
            <View
              style={{marginVertical: wp(2), width: wp(80), height: wp(0.25)}}
            />
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <View>
                <View style={{width: wp(8), height: wp(3)}} />
                <View
                  style={{marginVertical: wp(1), width: wp(14), height: wp(3)}}
                />
                <View style={{width: wp(12), height: wp(3)}} />
              </View>
              <View style={{marginLeft: wp(2)}}>
                <View style={{width: wp(8), height: wp(3)}} />
                <View
                  style={{marginVertical: wp(1), width: wp(8), height: wp(3)}}
                />
                <View style={{width: wp(8), height: wp(3)}} />
              </View>
              <View style={{marginLeft: wp(13), alignItems: 'center'}}>
                <View style={{width: wp(43), height: wp(10)}} />
                <View
                  style={{marginTop: wp(2), width: wp(30), height: wp(3)}}
                />
              </View>
            </View>
          </View>
        </View>
      </View>
      <View style={{borderWidth: 2, borderRadius: wp(2), marginBottom: wp(4)}}>
        <View
          style={{
            margin: wp(2),
          }}>
          <View style={{width: wp(20), height: wp(4)}} />
          <View style={{marginTop: wp(2), width: wp(38), height: wp(4)}} />
        </View>
        <View style={{width: wp(92), height: wp(1)}} />
        <View style={{margin: wp(2)}}>
          <View
            style={{
              borderWidth: wp(0.25),
              borderRadius: wp(2),
              padding: wp(2),
            }}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <View>
                <View style={{width: wp(20), height: wp(4)}} />
                <View
                  style={{marginTop: wp(2), width: wp(50), height: wp(4)}}
                />
              </View>
              <View
                style={{
                  width: wp(0.25),
                  marginHorizontal: wp(2),
                  height: wp(10),
                }}
              />
              <View style={{marginLeft: wp(2), width: wp(25), height: wp(8)}} />
            </View>
            <View
              style={{marginVertical: wp(2), width: wp(80), height: wp(0.25)}}
            />
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <View>
                <View style={{width: wp(15), height: wp(3)}} />
                <View
                  style={{marginVertical: wp(2), width: wp(25), height: wp(3)}}
                />
                <View style={{width: wp(50), height: wp(3)}} />
                <View
                  style={{
                    marginVertical: wp(0.5),
                    width: wp(50),
                    height: wp(3),
                  }}
                />
                <View style={{width: wp(50), height: wp(3)}} />
              </View>
              <View style={{marginLeft: wp(9), alignItems: 'center'}}>
                <View style={{width: wp(15), height: wp(3)}} />
                <View
                  style={{marginVertical: wp(2), width: wp(20), height: wp(18)}}
                />
                <View style={{width: wp(20), height: wp(3)}} />
              </View>
            </View>
            <View
              style={{marginVertical: wp(2), width: wp(80), height: wp(0.25)}}
            />
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <View>
                <View style={{width: wp(8), height: wp(3)}} />
                <View
                  style={{marginVertical: wp(1), width: wp(14), height: wp(3)}}
                />
                <View style={{width: wp(12), height: wp(3)}} />
              </View>
              <View style={{marginLeft: wp(2)}}>
                <View style={{width: wp(8), height: wp(3)}} />
                <View
                  style={{marginVertical: wp(1), width: wp(8), height: wp(3)}}
                />
                <View style={{width: wp(8), height: wp(3)}} />
              </View>
              <View style={{marginLeft: wp(13), alignItems: 'center'}}>
                <View style={{width: wp(43), height: wp(10)}} />
                <View
                  style={{marginTop: wp(2), width: wp(30), height: wp(3)}}
                />
              </View>
            </View>
          </View>
        </View>
      </View>
    </SkeletonPlaceholder>
  );
}

const styles = StyleSheet.create({});
