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
  autoCapitalize = 'sentences',
  multiLine = false,
  numberOfLines,
  textAlignVertical,
  style,
  placeholder,
  placeholderTextColor,
  borderColor = Globalstyle.lightGreyColor,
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
      <View style={{flexDirection: 'row'}}>
        <TextInput
          editable={datePicker ? false : true}
          value={value}
          onChangeText={onChangeText}
          autoCapitalize={autoCapitalize}
          multiline={multiLine}
          numberOfLines={numberOfLines}
          textAlignVertical={textAlignVertical}
          style={[
            styles.input,
            {
              width: width,
              style,
              borderColor: borderColor,
              borderWidth: 1,
              borderRadius: 5,
              backgroundColor: Globalstyle.bgColorCard,
              paddingHorizontal: wp(2),
              paddingVertical: wp(1.25),
              fontWeight: '800',
            },
          ]}
          keyboardType={keyboardType}
          // keyboardType='number-pad'
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor}
        />
        <Gap width={wp(2.5)} />
        {width === '50%' && (
          <Text
            style={{
              fontSize: wp(2),
              fontWeight: '400',
              color: 'black',
              fontFamily: 'Roboto',
              textAlignVertical: 'bottom',
            }}>
            {desc}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    fontSize: wp(3),
    fontWeight: '400',
    fontFamily: 'Roboto',
    borderBottomWidth: 1,
    borderColor: Globalstyle.lightGreyColor,
    color: 'black',
  },
});
