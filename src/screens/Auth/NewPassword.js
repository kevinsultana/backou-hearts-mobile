import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import LogoApps from '../../components/LogoApps';
import FormInput from '../../components/FormInput';
import LoginBtn from '../../components/LoginBtn/LoginBtn';
import BottomLogo from '../../components/BottomLogo/BottomLogo';
import Gap from '../../components/Gap';
import Toast from 'react-native-toast-message';

export default function NewPassword() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (newPassword === '' || confirmPassword === '') {
      Toast.show({type: 'error', text1: 'Please enter Username and Password'});
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Toast.show({type: 'error', text1: 'Under Development'});
    }, 2000);
  };
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Logo */}
        <View style={styles.viewLogo}>
          <LogoApps />
        </View>

        {/* form input username and Password*/}
        <View style={styles.viewForm}>
          <FormInput
            title={'New Password'}
            password={false}
            placeholder={'New Password'}
            onChangeText={text => setNewPassword(text)}
          />

          <Gap height={hp(2.5)} />

          <FormInput
            title={'Password'}
            password={true}
            placeholder={'Password'}
            onChangeText={text => setConfirmPassword(text)}
          />
        </View>

        {/* Login Btn */}
        <View style={styles.viewBtnAction}>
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
  viewBtnAction: {
    alignItems: 'center',
    marginTop: hp(5),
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
