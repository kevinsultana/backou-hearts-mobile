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
import Globalstyle from '../../../style/globalstyle';

export default function SearchBar({
  value,
  onChangeText,
  editable = true,
  width = wp(72),
  placeholder = 'Cari Data',
}) {
  return (
    <View style={{flexDirection: 'row', alignItems: 'center'}}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: Globalstyle.whiteColor,
          borderWidth: wp(0.25),
          borderColor: Globalstyle.borderColor,
          paddingHorizontal: wp(2),
          elevation: 3,
          borderRadius: wp(2.5),
          height: hp(5),
          width: width,
        }}>
        <Icon
          name="magnify"
          size={hp(2)}
          color={Globalstyle.placeholderTextColor}
        />
        <TextInput
          placeholder={placeholder}
          editable={editable}
          placeholderTextColor={Globalstyle.placeholderTextColor}
          style={{flex: 1, marginRight: wp(1), color: 'black', fontSize: wp(3)}}
          value={value}
          onChangeText={onChangeText}
        />
        {value.length > 0 && (
          <TouchableOpacity onPress={() => onChangeText('')}>
            <Icon
              name="close"
              size={hp(2)}
              color={Globalstyle.placeholderTextColor}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
