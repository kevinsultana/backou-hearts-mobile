import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import LogoApps from '../components/LogoApps';
import LoginBtn from '../components/LoginBtn/LoginBtn';
import LogoHino from '../components/LogoHino';
import VerificationInput from '../components/VerificationInput/VerificationInput';
import Globalstyle from '../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import BottomLogo from '../components/BottomLogo/BottomLogo';

export default function VerificationCode() {
  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      {/* Logo */}
      <View
        style={{
          paddingBottom: hp(3),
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
          marginHorizontal: hp(6.5),
          textAlign: 'center',
        }}>
        Masukan Kode Verfikasi
      </Text>

      <View
        style={{
          marginHorizontal: hp(2),
          marginTop: hp(8),
          alignItems: 'center',
        }}>
        <VerificationInput />
      </View>

      {/* Login Btn */}
      <View style={{alignItems: 'center', marginTop: hp(18.5)}}>
        <LoginBtn disabled={false} title={'Kirim'} />
      </View>

      {/* logo Bottom */}
      <View style={{alignItems: 'center', marginTop: hp(19)}}>
        <BottomLogo />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
