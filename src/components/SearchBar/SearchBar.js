import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function SearchBar() {
  return (
    <View style={{flexDirection: 'row', alignItems: 'center'}}>
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: 'white',
          borderWidth: 1,
          borderColor: '#EFEFEF',
          paddingHorizontal: 8,
          elevation: 3,
          borderRadius: 10,
        }}>
        <Icon name="magnify" size={16} color={'#B1B1B1'} />
        <TextInput placeholder="Search" placeholderTextColor={'#B1B1B1'} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
