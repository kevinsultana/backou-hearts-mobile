import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Gap from './Gap';

export default function Motto() {
  return (
    <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
      <View
        style={{
          width: 60,
          height: 60,
          borderRadius: 100,
          borderWidth: 5,
          borderColor: 'lightblue',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Text style={{textAlign: 'center', fontSize: 10}}>Integritas</Text>
      </View>

      <Gap width={20} />

      <View
        style={{
          width: 60,
          height: 60,
          borderRadius: 100,
          borderWidth: 5,
          borderColor: 'lightblue',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Text style={{textAlign: 'center', fontSize: 10}}>Kontribusi</Text>
      </View>

      <Gap width={20} />

      <View
        style={{
          width: 60,
          height: 60,
          borderRadius: 100,
          borderWidth: 5,
          borderColor: 'lightblue',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Text style={{textAlign: 'center', fontSize: 10}}>Empati</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
