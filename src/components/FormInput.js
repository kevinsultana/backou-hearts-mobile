import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Globalstyle from '../style/globalstyle';

export default function FormInput({
  value,
  password,
  keyboardType,
  autoCapitalize,
  placeholder,
  onChangeText,
  title,
}) {
  const [secure, setSecure] = useState(false);

  return (
    <View>
      <Text
        style={{
          marginBottom: wp(2),
          fontSize: wp(3),
          fontWeight: '400',
          fontFamily: 'Roboto',
          color: 'black',
        }}>
        {title}
      </Text>

      <View
        style={{
          borderRadius: 8,
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: Globalstyle.lightWhiteColor,
        }}>
        <TextInput
          //   backgroundColor={''}
          placeholder={placeholder}
          placeholderTextColor={Globalstyle.placeholderTextColor}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={password && secure}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          style={{
            flex: 0.98,
            marginHorizontal: 8,
            fontSize: wp(4),
            color: 'black',
            paddingVertical: wp(3),
          }}
        />
        {password && (
          <TouchableOpacity onPress={() => setSecure(!secure)}>
            <Icon
              name={secure ? 'eye-off-outline' : 'eye-outline'}
              size={hp(2)}
              color="#414141"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
