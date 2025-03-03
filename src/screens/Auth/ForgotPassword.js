import {SafeAreaView, StyleSheet, Text, View, ScrollView} from 'react-native';
import React from 'react';
import LogoApps from '../../components/Auth/LogoApps';
import FormInput from '../../components/Auth/FormInput';
import LoginBtn from '../../components/Auth/LoginBtn';
import Globalstyle from '../../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import BottomLogo from '../../components/Auth/BottomLogo';

export default function ForgotPassword({navigation}) {
  return (
    <SafeAreaView style={Globalstyle.safeAreaViewBackground}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Logo */}
        <View style={styles.viewLogo}>
          <LogoApps />
        </View>

        {/* text */}
        <View style={styles.viewHeaderText}>
          <Text
            style={[
              Globalstyle.text12400,
              {textAlign: 'center', color: Globalstyle.greyColor},
            ]}>
            Masukan Alamat Email Yang Sudah Terdaftar Untuk Mendapatkan Kode OTP
          </Text>
        </View>

        {/* form Input Email Forgot */}
        <View style={styles.FormInput}>
          <FormInput
            title={'Email'}
            password={false}
            placeholder={'User@gmail.com'}
          />
        </View>

        {/* Login Btn */}
        <View style={styles.viewBtn}>
          <LoginBtn
            title={'Kirim'}
            onPress={() => {
              navigation.navigate('VerificationCode');
            }}
          />
        </View>

        {/* logo Bottom */}
        <View style={styles.viewLogoBottom}>
          <BottomLogo />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  viewLogoBottom: {
    alignItems: 'center',
    marginTop: hp(19),
  },
  viewBtn: {
    alignItems: 'center',
    marginTop: hp(17.5),
  },
  FormInput: {
    marginHorizontal: wp(4),
    marginTop: hp(3.5),
  },
  viewHeaderText: {
    marginHorizontal: wp(6),
  },
  viewLogo: {
    paddingBottom: hp(3.5),
    paddingTop: hp(11),
    alignItems: 'center',
  },
});
