import {TouchableOpacity, Text, View, StyleSheet} from 'react-native';
import React from 'react';
import Globalstyle from '../../style/globalstyle';

const PrinterItemList = ({
  label,
  value,
  onPress,
  connected,
  actionText,
  color = '#00BCD4',
}) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: Globalstyle.lightWhiteColor,
        marginBottom: 12,
        padding: 12,
        borderRadius: 4,
      }}>
      <View>
        <Text
          style={{
            fontWeight: '400',
            fontSize: 12,
            fontFamily: 'Roboto',
            color: Globalstyle.blackColor,
          }}>
          {label || 'UNKNOWN'}
        </Text>
        <Text
          style={{
            fontWeight: '400',
            fontSize: 10,
            fontFamily: 'Roboto',
            color: Globalstyle.blackColor,
          }}>
          Mac address : {value}
        </Text>
      </View>
      {connected && (
        <Text
          style={{
            fontWeight: '400',
            fontSize: 14,
            fontFamily: 'Roboto',
            color: color,
          }}>
          Connected
        </Text>
      )}
      {!connected && (
        <TouchableOpacity
          onPress={onPress}
          style={{
            backgroundColor: color,
            paddingHorizontal: 10,
            paddingVertical: 8,
            borderRadius: 4,
          }}>
          <Text style={{color: 'white', fontSize: 14, fontFamily: 'Roboto'}}>
            {actionText}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default PrinterItemList;

const styles = StyleSheet.create({});
