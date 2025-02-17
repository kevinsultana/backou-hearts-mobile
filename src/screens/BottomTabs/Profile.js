import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useContext, useState} from 'react';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Globalstyle from '../../style/globalstyle';
import ProfileInfo from '../../components/ProfileInfo/ProfileInfo';
import {GlobalContext} from '../../context/GlobalContext';
import Gap from '../../components/Gap';
import ModalKonfirmasi from '../../components/ModalKonfirmasi/ModalKonfirmasi';
import EncryptedStorage from 'react-native-encrypted-storage';

export default function Profile({navigation}) {
  const {userProfile, setUserProfile} = useContext(GlobalContext);

  // console.log('userProfile', JSON.stringify(userProfile, null, 2));

  const logout = async () => {
    try {
      await EncryptedStorage.removeItem('token');
      await EncryptedStorage.removeItem('userLoginInfo');
      navigation.reset({
        index: 0,
        routes: [{name: 'Login'}], // Mengatur ulang ke layar Login
      });
      setUserProfile([]);
    } catch (error) {
      console.log(error);
    }
  };

  const [modalLogout, setModalLogout] = useState(false);

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
      <ScrollView>
        <View style={{marginTop: wp(2), marginHorizontal: wp(4)}}>
          <Text style={styles.text14700}>Account</Text>
          <View style={{marginTop: wp(2)}} />
          <Text style={styles.text12400}>Personal Information</Text>
        </View>

        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: wp(4),
          }}>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: Globalstyle.lightGreyColor,
              borderRadius: wp(20),
              padding: wp(2),
            }}>
            <Icon name="account" size={wp(20)} />
          </View>
        </View>

        <View style={{marginTop: wp(5), marginHorizontal: wp(4)}}>
          <Text style={styles.text12700}>Employee Information</Text>
          <ProfileInfo
            title1={'Employee No.'}
            desc1={userProfile[0]?.EmployeeNo}
            title2={'Start Date'}
            desc2={userProfile[0]?.CreationDateTime}
          />
          <ProfileInfo
            title1={'Job Title'}
            desc1={userProfile[0]?.JobTitleDescription}
            title2={'Job Position'}
            desc2={userProfile[0]?.JobPosiitionDescription}
          />
          <ProfileInfo
            title1={'Division / Department'}
            desc1={userProfile[0]?.Department}
            title2={'Office Phone'}
            desc2={
              userProfile[0]?.OfficePhoneNo === ''
                ? '-'
                : userProfile[0]?.OfficePhoneNo
            }
          />
          <Gap height={wp(5)} />
          <Text style={styles.text12700}>Personal Information</Text>
          <ProfileInfo
            title1={'Full Name'}
            desc1={userProfile[0]?.ChangeUserName}
            title2={'Gender'}
            desc2={
              userProfile[0]?.Gender === 'M'
                ? 'Male'
                : userProfile[0]?.Gender === 'F'
                ? 'Female'
                : '-'
            }
          />
          <ProfileInfo
            title1={'City'}
            desc1={userProfile[0]?.City}
            title2={'Province'}
            desc2={userProfile[0]?.Province}
          />
          <ProfileInfo
            title1={'ZIP Code'}
            desc1={userProfile[0]?.ZipCode}
            title2={'Citizenship'}
            desc2={userProfile[0]?.Citizenship}
          />
          <ProfileInfo
            title1={'Mobile Phone'}
            desc1={
              userProfile[0]?.MobilePhoneNo === ''
                ? '-'
                : userProfile[0]?.MobilePhoneNo
            }
            title2={'Email Address'}
            desc2={
              userProfile[0]?.EmailAddress === ''
                ? '-'
                : userProfile[0]?.EmailAddress
            }
          />
          <ProfileInfo
            title1={'ID Type'}
            desc1={userProfile[0]?.IdType}
            title2={'ID No.'}
            desc2={userProfile[0]?.IdNo}
          />
          <Gap height={wp(5)} />
          <Text style={styles.text12700}>Marital Status</Text>
          <ProfileInfo
            title1={'Marital Status'}
            desc1={
              userProfile[0]?.MaritalStatus === 'S'
                ? 'Single'
                : userProfile[0]?.MaritalStatus === 'M'
                ? 'Married'
                : '-'
            }
            title2={'No. of Children'}
            desc2={userProfile[0]?.NoOfChildren}
          />
        </View>
        <Gap height={wp(10)} />
        <TouchableOpacity
          onPress={() => setModalLogout(true)}
          style={{marginHorizontal: wp(4)}}>
          <View
            style={{
              alignItems: 'center',
              borderWidth: 1,
              borderColor: 'red',
              borderRadius: wp(2),
              paddingVertical: wp(3),
            }}>
            <Text style={styles.text14400}>Logout</Text>
          </View>
        </TouchableOpacity>
        <Gap height={wp(6)} />
      </ScrollView>
      <ModalKonfirmasi
        visible={modalLogout}
        onPressVisible={() => setModalLogout(false)}
        message={'Apakah anda yakin ingin logout?'}
        onPressConfirm={() => logout()}
        actionBtnTitle={'      Logout      '}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  text14400: {
    ontSize: wp(3),
    fontWeight: '400',
    fontFamily: 'Roboto',
    color: 'red',
  },
  text12700: {
    fontSize: wp(3),
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: 'black',
  },
  text12400: {
    fontSize: wp(3),
    fontWeight: '400',
    fontFamily: 'Roboto',
    color: 'black',
  },
  text14700: {
    fontSize: wp(3.5),
    fontWeight: '700',
    fontFamily: 'Roboto',
    color: 'black',
  },
});
