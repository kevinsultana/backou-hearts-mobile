import {StyleSheet, Text, TextInput, View} from 'react-native';
import React, {useState} from 'react';
import Gap from '../Gap';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';

export default function FormInputPacking({
  title,
  width = '100%',
  value,
  onChangeText,
  datePicker,
  keyboardType = 'default',
  desc = 'Kg',
  required = true,
}) {
  return (
    <View>
      <View style={{flexDirection: 'row'}}>
        <Text
          style={{
            fontSize: wp(3),
            fontWeight: '400',
            color: 'black',
            fontFamily: 'Roboto',
          }}>
          {title}
        </Text>
        {required && <Text style={{color: 'red', marginLeft: wp(1)}}>*</Text>}
      </View>
      <View style={{flexDirection: 'row', alignItems: 'baseline'}}>
        {/* {datePicker ? (
          <View style={{borderBottomWidth: 1, width: width}}>
            <Text
              style={{
                fontSize: 12,
                fontWeight: '700',
                color: 'black',
                fontFamily: 'Roboto',
                marginVertical: 18,
              }}>
              {value}
            </Text>
          </View>
        ) : (
          <TextInput
          editable={false}
            value={value}
            onChangeText={onChangeText}
            style={{borderBottomWidth: 1, width: width}}
          />
        )} */}
        <TextInput
          editable={datePicker ? false : true}
          value={value}
          onChangeText={onChangeText}
          style={{
            fontSize: wp(3),
            fontWeight: '400',
            fontFamily: 'Roboto',
            borderBottomWidth: 1,
            borderColor: Globalstyle.lightGreyColor,
            width: width,
            color: 'black',
          }}
          keyboardType={keyboardType}
        />
        <Gap width={wp(2.5)} />
        {width === '50%' && (
          <Text
            style={{
              fontSize: wp(2),
              fontWeight: '400',
              color: 'black',
              fontFamily: 'Roboto',
            }}>
            {desc}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
