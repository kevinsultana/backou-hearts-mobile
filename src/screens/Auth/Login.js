import {
  ActivityIndicator,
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
        console.log('error axios', error.response);
      } else {
        console.log('error syntax', error);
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
    <SafeAreaView style={Globalstyle.safeAreaViewBackground}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Logo */}
        <View style={styles.viewLogo}>
          <LogoApps />
        </View>

        {/* form input username */}
        <View style={styles.viewForm}>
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
            style={styles.btnForgot}>
            <Text
              style={[Globalstyle.text10400, {color: Globalstyle.redColor}]}>
              Forgot Password?
            </Text>
          </TouchableOpacity>
        </View>

        {/* Login Btn */}
        <View style={styles.viewBtnLogin}>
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
  viewBtnLogin: {
    alignItems: 'center',
    marginTop: hp(5),
  },
  btnForgot: {
    alignSelf: 'flex-end',
    marginTop: hp(1),
  },
  viewForm: {
    marginHorizontal: wp(5),
  },
  viewLogo: {
    paddingBottom: hp(10),
    paddingTop: hp(10),
    alignItems: 'center',
  },
});
