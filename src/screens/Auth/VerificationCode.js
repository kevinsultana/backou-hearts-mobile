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
import LogoHino from '../../components/LogoHino';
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
    setTime(10);
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
      <ScrollView showsVerticalScrollIndicator={false}>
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
            fontSize: hp(1.5),
            fontWeight: '400',
            fontFamily: 'Roboto',
            color: Globalstyle.greyColor,
            marginHorizontal: hp(6.5),
            textAlign: 'center',
          }}>
          Masukan Kode OTP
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
          <LoginBtn
            onPress={() => navigation.navigate('NewPassword')}
            disabled={false}
            title={'Verifikasi'}
          />
        </View>

        <View style={{alignItems: 'center', marginTop: hp(6.5)}}>
          <Text style={{color: 'black', fontSize: wp(3)}}>
            Belum Menerima Kode OTP?
          </Text>
          <View style={{flexDirection: 'row'}}>
            <Pressable
              style={{flexDirection: 'row'}}
              disabled={time > 0}
              onPress={() => {
                console.log('pressed'), resetTimer();
              }}>
              <Text
                style={
                  time > 0
                    ? {color: 'black', fontSize: wp(3)}
                    : {color: Globalstyle.redColor, fontSize: wp(3)}
                }>
                Resend
              </Text>
              <Gap width={4} />
              <Text style={{color: 'black', fontSize: wp(3)}}>In</Text>
            </Pressable>
            <Gap width={4} />
            <Text
              style={
                time > 0
                  ? {color: Globalstyle.redColor, fontSize: wp(3)}
                  : {color: 'black', fontSize: wp(3)}
              }>
              {formatTime(time)}
            </Text>
          </View>
        </View>

        {/* logo Bottom */}
        <View
          style={{
            alignItems: 'center',
            marginTop: wp(16),
          }}>
          <BottomLogo />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
