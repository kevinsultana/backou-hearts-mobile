import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Gap from './Gap';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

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
          fontSize: hp(2),
          fontWeight: '400',
          fontFamily: 'Roboto',
          color: 'black',
        }}>
        {title}
      </Text>

      <View
        style={{
          borderRadius: 10,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        <TextInput
          //   backgroundColor={''}
          placeholder={placeholder}
          placeholderTextColor={'#B1B1B1'}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={password && secure}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          style={{flex: 1}}
        />
        <Gap width={10} />
        {password && (
          <TouchableOpacity onPress={() => setSecure(!secure)}>
            <Icon
              name={secure ? 'eye-off' : 'eye'}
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
