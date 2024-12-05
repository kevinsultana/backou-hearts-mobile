import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import LogoApps from '../components/LogoApps';
import FormInput from '../components/FormInput';
import Gap from '../components/Gap';
import Motto from '../components/Motto';
import LoginBtn from '../components/LoginBtn/LoginBtn';
import LogoHino from '../components/LogoHino';
import Globalstyle from '../style/globalstyle';
import BottomLogo from '../components/BottomLogo/BottomLogo';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function Login({navigation}) {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Logo */}
        <View
          style={{
            paddingBottom: hp(10),
            paddingTop: hp(10),
            alignItems: 'center',
          }}>
          <LogoApps />
        </View>

        {/* form input username */}
        <View style={{marginHorizontal: wp(5)}}>
          <FormInput
            title={'User Name'}
            password={false}
            placeholder={'Username'}
          />

          <Gap height={hp(2.5)} />

          {/* forn input password */}
          <FormInput
            title={'Password'}
            password={true}
            placeholder={'Password'}
          />

          {/* ForgotPassword */}
          <TouchableOpacity
            onPress={() => navigation.navigate('ForgotPassword')}
            style={{alignSelf: 'flex-end', marginTop: hp(1)}}>
            <Text
              style={{
                color: Globalstyle.redColor,
                fontSize: wp(2.4),
                fontFamily: 'Roboto',
                fontWeight: '400',
              }}>
              Forgot Password?
            </Text>
          </TouchableOpacity>
        </View>

        {/* Login Btn */}
        <View style={{alignItems: 'center', marginTop: hp(5)}}>
          <LoginBtn
            title={'Login'}
            onPress={() => navigation.navigate('Home')}
          />
        </View>

        {/* logo Bottom */}
        <View style={{alignItems: 'center', marginTop: hp(19)}}>
          <BottomLogo />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
