import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import LogoApps from '../../components/LogoApps';
import FormInput from '../../components/FormInput';
import Gap from '../../components/Gap';
import LoginBtn from '../../components/LoginBtn/LoginBtn';
import Globalstyle from '../../style/globalstyle';
import BottomLogo from '../../components/BottomLogo/BottomLogo';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import axios, {Axios} from 'axios';
import EncryptedStorage from 'react-native-encrypted-storage';
import Toast from 'react-native-toast-message';
import BaseApi from '../../API/BaseApi';

export default function Login({navigation}) {
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (userName === '' || password === '') {
      Toast.show({type: 'error', text1: 'Please enter Username and Password'});
      return;
    }

    setLoading(true);
    try {
      const response = await BaseApi.post('/login', {
        EmployeeNo: userName,
        Password: password,
      });
      await EncryptedStorage.setItem(
        'token',
        JSON.stringify({accessToken: response.data.access_token}),
      );
      await EncryptedStorage.setItem(
        'userLoginInfo',
        JSON.stringify({employeeNo: userName, password: password}),
      );
      Toast.show({
        type: 'success',
        text1: 'Login Success',
      });

      navigation.replace('BottomTabNavigator');
      setLoading(false);
    } catch (error) {
      setLoading(false);
      Toast.show({
        type: 'error',
        text1: 'Cannot Login,',
        text2: 'Check User Name, Password, and Internet',
        text2Style: {color: 'black', fontWeight: 'bold'},
      });
      if (isAxiosError(error)) {
        console.log('error axiassd', error.response);
      } else {
        console.log('error axios', error);
      }
    }
  };

  const getToken = async () => {
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      if (userToken !== null) {
        navigation.replace('BottomTabNavigator');
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getToken();
  }, []);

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
            onChangeText={text => setUserName(text)}
          />

          <Gap height={hp(2.5)} />

          {/* forn input password */}
          <FormInput
            title={'Password'}
            password={true}
            placeholder={'Password'}
            onChangeText={text => setPassword(text)}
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
            title={
              loading ? (
                <ActivityIndicator
                  animating={true}
                  size={'large'}
                  color={'white'}
                />
              ) : (
                'Login'
              )
            }
            onPress={() => login()}
            // disabled={userName === '' || password === ''}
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
