import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useContext, useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import EncryptedStorage from 'react-native-encrypted-storage';
import {isAxiosError} from 'axios';
import {useFocusEffect} from '@react-navigation/native';

import BaseApi from '../../API/BaseApi';
import LogoHeader from '../../components/BottomTabsNav/Home/LogoHeader';
import HeroImage from '../../components/BottomTabsNav/Home/HeroImage';
import MenuNavigation from '../../components/BottomTabsNav/Home/MenuNavigation';
import SkeletonLoaderMenuHome from '../../components/BottomTabsNav/Home/SkeletonLoaderMenuHome';
import Globalstyle from '../../style/globalstyle';
import {GlobalContext} from '../../context/GlobalContext';
import Toast from 'react-native-toast-message';

export default function Home({navigation}) {
  const [isLoading, setIsLoading] = useState(false);
  const {
    userProfile,
    setUserProfile,
    setWarehouseAuth,
    setUserPrivilege,
    userPrivilege,
  } = useContext(GlobalContext);
  const getProfile = async () => {
    setIsLoading(true);
    try {
      const token = await EncryptedStorage.getItem('token');
      const userToken = JSON.parse(token);
      const response = await BaseApi.get('/user-profile', {
        headers: {
          Authorization: `Bearer ${userToken.accessToken}`,
        },
      });
      const dataUserProfile = response.data?.UserProfile;
      const dataWarehouseAuth = response.data?.WarehouseAuthority;
      const dataPrivilege = response.data?.privilege;
      setUserProfile(dataUserProfile);
      setWarehouseAuth(dataWarehouseAuth);
      setUserPrivilege(dataPrivilege);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
      Toast.show({
        type: 'error',
        text1: 'Gagal Memuat Data Profil',
        text2: 'Gangguan API',
      });
      if (isAxiosError(error)) {
        console.error('Axios Error:', error.response?.data || error.message);
      } else {
        console.error('Error:', error.message);
      }
    }
  };

  useFocusEffect(
    useCallback(() => {
      getProfile();
    }, []),
  );

  const privilegePacking = (userPrivilege?.menus || []).find(
    menu => menu.menu_name === 'Packing',
  );

  const privilegeItemLocation = (userPrivilege?.menus || []).find(
    menu => menu.menu_name === 'Item Location',
  );

  const privilegeStockOpname = (userPrivilege?.menus || []).find(
    menu => menu.menu_name === 'Stock Opname',
  );

  const handleMenuPacking = () => {
    if (privilegePacking?.allow_read === false) {
      Toast.show({type: 'error', text1: 'Anda Tidak Memiliki Akses'});
      return;
    }
    navigation.navigate('PackingList');
  };

  const handleMenuItemLocation = () => {
    if (privilegeItemLocation?.allow_read === false) {
      Toast.show({type: 'error', text1: 'Anda Tidak Memiliki Akses'});
      return;
    }
    navigation.navigate('ItemLocationMaintenance');
  };

  const handleMenuStockOpname = () => {
    if (privilegeStockOpname?.allow_read === false) {
      Toast.show({type: 'error', text1: 'Anda Tidak Memiliki Akses'});
      return;
    }
    navigation.navigate('StockOpname');
  };

  return (
    <SafeAreaView style={Globalstyle.safeAreaViewBackground}>
      {/* header */}
      <View style={styles.viewHeader}>
        <LogoHeader userProfile={userProfile} isLoading={isLoading} />
      </View>

      {/* hero Image */}
      <View style={styles.viewHeroImg}>
        <HeroImage source={require('../../assets/HeroImage.png')} />
      </View>

      {/* Text Menu Navigation */}
      <View style={styles.viewTextNav}>
        <Text style={[Globalstyle.text16700, styles.textBlack]}>
          Warehouse Management System
        </Text>
      </View>

      {/* Menu Navigation */}
      {isLoading ? (
        <SkeletonLoaderMenuHome />
      ) : (
        <View style={styles.viewMenuNav}>
          <MenuNavigation
            onPress={() => handleMenuPacking()}
            title={'Packing List'}
            icon={'package'}
          />
          <MenuNavigation
            onPress={() => {
              handleMenuItemLocation();
              // navigation.navigate('PrintLabelStock');
            }}
            title={'Item Location'}
            icon={'truck'}
          />
          <MenuNavigation
            onPress={() => {
              handleMenuStockOpname();
              // navigation.navigate('PrintLabelStock');
            }}
            title={'Stock Counting'}
            icon={'calculator'}
          />
          <MenuNavigation
            onPress={() => {
              navigation.navigate('PrintLabelStock');
            }}
            title={'More'}
            icon={'dots-horizontal-circle'}
            disabled={isLoading}
          />
        </View>
      )}

      {/* Latest News */}
      <View style={styles.viewLatestNewsContainer}>
        <View style={styles.viewLatestNews}>
          <Text style={[Globalstyle.text16700, styles.textBlack]}>
            Latest News
          </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('PrintLabelStock')}>
            <Text style={[Globalstyle.text12400, styles.textRed]}>
              Lihat Lainnya
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.viewLatestNewsImg}>
          <HeroImage
            source={require('../../assets/LatestNews.png')}
            height={hp(25)}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  viewLatestNewsImg: {
    width: wp(90),
  },
  viewLatestNews: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: wp(4),
  },
  viewLatestNewsContainer: {
    marginHorizontal: wp(4),
  },
  textRed: {
    color: Globalstyle.redColor,
  },
  textBlack: {
    color: 'black',
  },
  viewMenuNav: {
    flexDirection: 'row',
    marginHorizontal: wp(6),
    justifyContent: 'space-between',
    marginBottom: hp(3),
  },
  viewTextNav: {
    marginHorizontal: wp(4),
    marginBottom: hp(2),
  },
  viewHeroImg: {
    width: wp(90),
    height: hp(27),
    marginHorizontal: wp(4),
    marginVertical: hp(2.5),
    alignSelf: 'center',
  },
  viewHeader: {
    marginTop: hp(2),
    marginHorizontal: wp(4),
  },
});
