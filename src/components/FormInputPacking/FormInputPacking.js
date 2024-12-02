import {StyleSheet, Text, TextInput, View} from 'react-native';
import React, {useState} from 'react';
import Gap from '../Gap';

export default function FormInputPacking({
  title,
  width = '100%',
  value,
  onChangeText,
  datePicker,
}) {
  return (
    <View>
      <View style={{flexDirection: 'row'}}>
        <Text
          style={{
            fontSize: 12,
            fontWeight: '400',
            color: 'black',
            fontFamily: 'Roboto',
          }}>
          {title}
        </Text>
        <Text style={{color: 'red', marginLeft: 5}}>*</Text>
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
          style={{borderBottomWidth: 1, width: width, color: 'black'}}
        />
        <Gap width={10} />
        {width === '50%' && (
          <Text
            style={{
              fontSize: 8,
              fontWeight: '400',
              color: 'black',
              fontFamily: 'Roboto',
            }}>
            Kg
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
