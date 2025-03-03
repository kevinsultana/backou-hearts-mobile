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
import ProfileInfo from '../../components/BottomTabsNav/Profile/ProfileInfo';
import {GlobalContext} from '../../context/GlobalContext';
import Gap from '../../components/Gap';
import EncryptedStorage from 'react-native-encrypted-storage';
import ModalKonfirmasi from '../../components/BottomTabsNav/Profile/ModalKonfirmasi';

export default function Profile({navigation}) {
  const {userProfile, setUserProfile} = useContext(GlobalContext);

  const logout = async () => {
    try {
      await EncryptedStorage.removeItem('token');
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
    <SafeAreaView style={Globalstyle.safeAreaViewBackground}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header & img */}
        <View style={{marginTop: wp(2), marginHorizontal: wp(4)}}>
          <Text style={[Globalstyle.text14700, styles.textBlack]}>Account</Text>
          <View style={{marginTop: wp(2)}} />
          <Text style={[Globalstyle.text12400, styles.textBlack]}>
            Personal Information
          </Text>
        </View>

        <View style={styles.profileContainer}>
          <View style={styles.profileImg}>
            <Icon name="account" size={wp(20)} />
          </View>
        </View>

        {/* Profile Info */}
        <View style={styles.profileInfo}>
          <Text style={[Globalstyle.text14700, styles.textBlack]}>
            Employee Information
          </Text>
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
          <Text style={[Globalstyle.text14700, styles.textBlack]}>
            Personal Information
          </Text>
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

        {/* Logout */}
        <TouchableOpacity
          onPress={() => setModalLogout(true)}
          style={styles.logoutContainer}>
          <View style={styles.logoutBtn}>
            <Text style={[Globalstyle.text14400, styles.textRed]}>Logout</Text>
          </View>
        </TouchableOpacity>
        <Gap height={wp(6)} />
      </ScrollView>

      {/* modal logout */}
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
  logoutBtn: {
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Globalstyle.redColor,
    borderRadius: wp(2),
    paddingVertical: wp(3),
  },
  logoutContainer: {
    marginHorizontal: wp(4),
  },
  profileInfo: {
    marginTop: wp(5),
    marginHorizontal: wp(4),
  },
  profileImg: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Globalstyle.lightGreyColor,
    borderRadius: wp(20),
    padding: wp(2),
  },
  profileContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: wp(4),
  },
  textRed: {
    color: Globalstyle.redColor,
  },
  textBlack: {
    color: Globalstyle.blackColor,
  },
});
