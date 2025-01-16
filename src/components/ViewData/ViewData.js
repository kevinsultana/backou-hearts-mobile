import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';

export default function ViewData({title, value, flex = 1}) {
  return (
    <View style={{flex: flex}}>
      <Text style={styles.textItemForm}>{title}</Text>
      <View style={{marginTop: wp(2)}} />
      <Text style={styles.textListItems}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  textListItems: {
    fontSize: wp(3),
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: 'black',
  },
  textItemForm: {
    fontSize: wp(3),
    fontWeight: '400',
    color: 'black',
    fontFamily: 'Roboto',
  },
});
