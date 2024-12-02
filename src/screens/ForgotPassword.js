import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import LogoApps from '../components/LogoApps';
import FormInput from '../components/FormInput';
import LoginBtn from '../components/LoginBtn/LoginBtn';
import LogoHino from '../components/LogoHino';
import Globalstyle from '../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import BottomLogo from '../components/BottomLogo/BottomLogo';

export default function ForgotPassword({navigation}) {
  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      {/* Logo */}
      <View
        style={{
          paddingBottom: hp(3.5),
          paddingTop: hp(11),
          alignItems: 'center',
        }}>
        <LogoApps />
      </View>

      {/* text */}
      <Text
        style={{
          fontSize: hp(2),
          fontWeight: '400',
          fontFamily: 'Roboto',
          color: Globalstyle.greyColor,
          marginHorizontal: wp(6.5),
          textAlign: 'center',
        }}>
        Masukan Alamat Email Yang Sudah Terdaftar Untuk Mendapatkan Kode
        Verfikasi asd
      </Text>

      {/* form Input Email Forgot */}
      <View style={{marginHorizontal: 16, marginTop: 28}}>
        <FormInput
          title={'Email'}
          password={false}
          placeholder={'User@gmail.com'}
        />
      </View>

      {/* Login Btn */}
      <View style={{alignItems: 'center', marginTop: hp(17.5)}}>
        <LoginBtn
          title={'Kirim'}
          onPress={() => {
            navigation.navigate('VerificationCode');
          }}
        />
      </View>

      {/* logo Bottom */}
      <View style={{alignItems: 'center', marginTop: hp(19)}}>
        <BottomLogo />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
