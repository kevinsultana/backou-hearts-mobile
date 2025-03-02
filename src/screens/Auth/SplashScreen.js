import {SafeAreaView} from 'react-native';
import React from 'react';
import SkeletonLoaderSplashScreen from '../../components/SkeletonLoader/SkeletonLoaderSplashScreen';
import Globalstyle from '../../style/globalstyle';

export default function SplashScreen({navigation}) {
  setTimeout(() => {
    navigation.replace('Login');
  }, 3000);

  return (
    <SafeAreaView style={Globalstyle.safeAreaViewBackground}>
      <SkeletonLoaderSplashScreen />
    </SafeAreaView>
  );
}
