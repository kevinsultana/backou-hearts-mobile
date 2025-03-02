import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import LogoApps from '../../components/LogoApps';
import LoginBtn from '../../components/LoginBtn/LoginBtn';
import VerificationInput from '../../components/VerificationInput/VerificationInput';
import Globalstyle from '../../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import BottomLogo from '../../components/BottomLogo/BottomLogo';
import Gap from '../../components/Gap';

export default function VerificationCode({navigation}) {
  const [time, setTime] = useState(5);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    let interval;

    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime(prevTime => prevTime - 1);
      }, 1000);
    } else if (time === 0) {
      clearInterval(interval);
      setIsRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRunning, time]);

  const formatTime = timeInSeconds => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = timeInSeconds % 60;
    return `${minutes < 10 ? '0' : ''}${minutes}:${
      seconds < 10 ? '0' : ''
    }${seconds}`;
  };

  const resetTimer = () => {
    setIsRunning(true);
    setTime(5);
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Logo */}
        <View style={styles.viewLogo}>
          <LogoApps />
        </View>

        {/* text */}
        <Text style={[Globalstyle.text12400, styles.text]}>
          Masukan Kode OTP
        </Text>

        <View style={styles.viewVerificationInput}>
          <VerificationInput />
        </View>

        {/* Login Btn */}
        <View style={styles.viewBtnAction}>
          <LoginBtn
            onPress={() => navigation.navigate('NewPassword')}
            disabled={false}
            title={'Verifikasi'}
          />
        </View>

        <View style={styles.viewResendOTP}>
          <Text
            style={[Globalstyle.text12400, {color: Globalstyle.blackColor}]}>
            Belum Menerima Kode OTP?
          </Text>
          <View style={{flexDirection: 'row'}}>
            <Pressable
              style={{flexDirection: 'row'}}
              disabled={time > 0}
              onPress={() => {
                resetTimer();
              }}>
              <Text
                style={
                  time > 0
                    ? [Globalstyle.text12400, {color: Globalstyle.blackColor}]
                    : [Globalstyle.text12400, {color: Globalstyle.redColor}]
                }>
                Resend
              </Text>
              <Gap width={4} />
              <Text
                style={[
                  Globalstyle.text12400,
                  {color: Globalstyle.blackColor},
                ]}>
                In
              </Text>
            </Pressable>
            <Gap width={4} />
            <Text
              style={
                time > 0
                  ? [Globalstyle.text12400, {color: Globalstyle.redColor}]
                  : [Globalstyle.text12400, {color: Globalstyle.blackColor}]
              }>
              {formatTime(time)}
            </Text>
          </View>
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
    marginTop: wp(16),
  },
  viewResendOTP: {
    alignItems: 'center',
    marginTop: hp(6.5),
  },
  viewBtnAction: {
    alignItems: 'center',
    marginTop: hp(18.5),
  },
  viewVerificationInput: {
    marginHorizontal: hp(2),
    marginTop: hp(8),
    alignItems: 'center',
  },
  text: {
    color: Globalstyle.greyColor,
    marginHorizontal: hp(6.5),
    textAlign: 'center',
  },
  viewLogo: {
    paddingBottom: hp(3),
    paddingTop: hp(11),
    alignItems: 'center',
  },
});
