import {ScrollView, StyleSheet, Text, View} from 'react-native';
import React from 'react';

export default function Tabel() {
  const tableData = [
    {no: '1', name: '69320E0W11 - LOCK ASSY, DOOR, LH', total: '2'},
    {no: '2', name: '69320E0W11 - LOCK ASSY, DOOR, LH', total: '3'},
    {no: '3', name: '69320E0W11 - LOCK ASSY, DOOR, LH', total: '4'},
    {no: '4', name: '69320E0W11 - LOCK ASSY, DOOR, LH', total: '5'},
    {no: '4', name: '69320E0W11 - LOCK ASSY, DOOR, LH', total: '5'},
    {no: '4', name: '69320E0W11 - LOCK ASSY, DOOR, LH', total: '5'},
    {no: '4', name: '69320E0W11 - LOCK ASSY, DOOR, LH', total: '5'},
    {no: '4', name: '69320E0W11 - LOCK ASSY, DOOR, LH', total: '5'},
  ];

  return (
    <View>
      <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
        <Text
          style={{
            borderWidth: 1,
            flex: 1,
            textAlign: 'center',
            fontWeight: 'bold',
            color: 'black',
          }}>
          No.
        </Text>
        <Text
          style={{
            borderWidth: 1,
            flex: 8,
            textAlign: 'center',
            fontWeight: 'bold',
            color: 'black',
          }}>
          Nama Item
        </Text>
        <Text
          style={{
            borderWidth: 1,
            flex: 1,
            textAlign: 'center',
            fontWeight: 'bold',
            color: 'black',
          }}>
          Jml
        </Text>
      </View>

      {tableData?.map((item, index) => (
        <ScrollView>
          <View
            key={index}
            style={{flexDirection: 'row', justifyContent: 'space-between'}}>
            <Text style={{borderWidth: 1, flex: 1, textAlign: 'center'}}>
              {item.no}
            </Text>
            <Text style={{borderWidth: 1, flex: 8, textAlign: 'center'}}>
              {item.name}
            </Text>
            <Text style={{borderWidth: 1, flex: 1, textAlign: 'center'}}>
              {item.total}
            </Text>
          </View>
        </ScrollView>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({});
