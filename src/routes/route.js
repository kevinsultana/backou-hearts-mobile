import {createNativeStackNavigator} from '@react-navigation/native-stack';

import PackingList from '../screens/PackingList';
import PickingList from '../screens/PickingList';
import ForgotPassword from '../screens/ForgotPassword';
import VerificationCode from '../screens/VerificationCode';
import KonfirmasiItem from '../screens/KonfirmasiItem';
import Konsolidasi from '../screens/Konsolidasi';
import PrintLabel from '../screens/PrintLabel';
import QRCodeScanner from '../screens/QRCodeScanner';
import PrintLabelStock from '../screens/PrintLabelStock';
import ProcessPacking from '../screens/ProcessPacking';
import PreviewPacking from '../screens/PreviewPacking';
import PreviewQRCode from '../screens/PreviewQRCode';
import PrintPackagingLabel from '../screens/PrintPackagingLabel';
import Home from '../screens/Home';
import SplashScreen from '../screens/SplashScreen';
import Login from '../screens/Login';
import NewPassword from '../screens/NewPassword';
import DataDokumenPacking from '../screens/DataDokumenPacking';

export default function Navigator() {
  const Stack = createNativeStackNavigator();
  return (
    <Stack.Navigator initialRouteName="SplashScreen">
      <Stack.Screen
        options={{headerShown: false, statusBarHidden: true}}
        name="SplashScreen"
        component={SplashScreen}
      />
      <Stack.Screen
        options={{headerShown: false, statusBarHidden: true}}
        name="Login"
        component={Login}
      />
      <Stack.Screen
        options={{headerShown: false, statusBarHidden: true}}
        name="NewPassword"
        component={NewPassword}
      />
      <Stack.Screen
        options={{headerShown: false, statusBarHidden: true}}
        name="ForgotPassword"
        component={ForgotPassword}
      />
      <Stack.Screen
        options={{headerShown: false, statusBarHidden: true}}
        name="VerificationCode"
        component={VerificationCode}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: 'white',
          statusBarStyle: 'light',
        }}
        name="Home"
        component={Home}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="PackingList"
        component={PackingList}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="PickingList"
        component={PickingList}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="KonfirmasiItem"
        component={KonfirmasiItem}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="Konsolidasi"
        component={Konsolidasi}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="PrintLabel"
        component={PrintLabel}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="QRCodeScanner"
        component={QRCodeScanner}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="PrintLabelStock"
        component={PrintLabelStock}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="ProcessPacking"
        component={ProcessPacking}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="PreviewPacking"
        component={PreviewPacking}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="PreviewQRCode"
        component={PreviewQRCode}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="PrintPackagingLabel"
        component={PrintPackagingLabel}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="DataDokumenPacking"
        component={DataDokumenPacking}
      />
    </Stack.Navigator>
  );
}
