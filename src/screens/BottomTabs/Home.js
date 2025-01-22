import {
  DeviceEventEmitter,
  Image,
  NativeEventEmitter,
  PermissionsAndroid,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useContext, useEffect, useState} from 'react';
import LogoHeader from '../../components/Home/LogoHeader';
import HeroImage from '../../components/Home/HeroImage';
import TextHeader from '../../components/Home/TextHeader';
import MenuNavigation from '../../components/Home/MenuNavigation';
import Globalstyle from '../../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import EncryptedStorage from 'react-native-encrypted-storage';
import axios, {isAxiosError} from 'axios';
import {GlobalContext} from '../../context/GlobalContext';

export default function Home({navigation}) {
  // API DARI JEKI UNOTEK
  // const {userProfile, setUserProfile} = useContext(GlobalContext);
  // // console.log(userProfile);
  // const getProfile = async () => {
  //   try {
  //     const token = await EncryptedStorage.getItem('token');
  //     const userToken = JSON.parse(token);
  //     // console.log(userToken.accessToken);
  //     const response = await axios.get(
  //       'https://g691m0k7-8000.asse.devtunnels.ms/user-profile',
  //       {
  //         headers: {
  //           Accept: 'application/json',
  //           Authorization: `Bearer ${userToken.accessToken}`,
  //         },
  //       },
  //     );
  //     const dataUserProfile = response.data.user_profile.GetUserProfileResult;
  //     setUserProfile(dataUserProfile);
  //     // console.log(JSON.stringify(dataUserProfile, null, 2));
  //   } catch (error) {
  //     if (isAxiosError(error)) {
  //       console.error('Axios Error:', error.response?.data || error.message);
  //     } else {
  //       console.error('Error:', error.message);
  //     }
  //   }
  // };

  // useEffect(() => {
  //   getProfile();
  // }, []);

  const {userProfile, setUserProfile, setUserLogin} = useContext(GlobalContext);

  // console.log(JSON.stringify(userLogin, null, 2));

  const getProfile = async () => {
    const userProfile = await EncryptedStorage.getItem('userAuth');
    const userData = JSON.parse(userProfile);
    try {
      const response = await axios.post(
        'http://apitest.hinodms.co.id/Request.ashx',
        {
          EmployeeNo: userData.EmployeeNo,
        },
        {
          headers: {
            Id: 'unotek',
            Pwd: 'unotek:unotekpassword123',
            ProcFlag: 'GetUserProfile',
            'Content-Type': 'application/json',
          },
        },
      );
      // console.log(JSON.stringify(response.data.GetUserProfileResult, null, 2));
      setUserProfile(response.data.GetUserProfileResult);
      setUserLogin(userData);
    } catch (error) {
      if (isAxiosError(error)) {
        console.error('Axios Error:', error.response?.data || error.message);
      } else {
        console.error('Error:', error.message);
      }
    }
  };

  useEffect(() => {
    getProfile();
  }, []);

  return (
    <SafeAreaView style={{backgroundColor: 'white', flex: 1}}>
      {/* header */}
      <View style={{marginTop: hp(2), marginHorizontal: wp(4)}}>
        <LogoHeader userProfile={userProfile} />
      </View>

      {/* hero Image */}
      <View
        style={{
          width: wp(90),
          height: hp(27),
          marginHorizontal: wp(4),
          marginVertical: hp(2.5),
          alignSelf: 'center',
        }}>
        <HeroImage source={require('../../assets/HeroImage.png')} />
      </View>

      {/* Text Menu Navigation */}
      <View style={{marginHorizontal: wp(4), marginBottom: hp(2)}}>
        <TextHeader title={'Warehouse Management System'} />
      </View>

      {/* Menu Navigation */}
      <View
        style={{
          flexDirection: 'row',
          marginHorizontal: wp(6),
          justifyContent: 'space-between',
          marginBottom: hp(3),
        }}>
        <MenuNavigation
          onPress={() => navigation.navigate('PackingList')}
          title={'Packing List'}
          icon={'package'}
        />
        <MenuNavigation
          onPress={() => {
            navigation.navigate('PrintLabel');
          }}
          title={'Item Location'}
          icon={'truck'}
        />
        <MenuNavigation
          onPress={() => {
            navigation.navigate('PrintLabelStock');
          }}
          title={'Stock Counting'}
          icon={'calculator'}
        />
        <MenuNavigation
          onPress={() => {}}
          title={'More'}
          icon={'dots-horizontal-circle'}
        />
      </View>

      {/* Latest News */}
      <View style={{marginHorizontal: wp(4)}}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: wp(4),
          }}>
          <TextHeader title={'Latest News'} type={1} />
          <TouchableOpacity>
            <TextHeader
              title={'Lihat Lainnya'}
              type={2}
              color={Globalstyle.redColor}
            />
          </TouchableOpacity>
        </View>
        <View
          style={{
            width: wp(90),
            height: hp(17),
          }}>
          <HeroImage
            source={require('../../assets/LatestNews.png')}
            height={hp(18)}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
