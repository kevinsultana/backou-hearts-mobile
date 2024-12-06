import {createNativeStackNavigator} from '@react-navigation/native-stack';

import Home from '../screens/Home';
import SplashScreen from '../screens/SplashScreen';
import Login from '../screens/Login';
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
        name="ForgotPassword"
        component={ForgotPassword}
      />
      <Stack.Screen
        options={{headerShown: false, statusBarHidden: true}}
        name="VerificationCode"
        component={VerificationCode}
      />
      <Stack.Screen
        options={{headerShown: false}}
        name="Home"
        component={Home}
      />
      <Stack.Screen
        options={{headerShown: false, statusBarColor: '#BE071C'}}
        name="PackingList"
        component={PackingList}
      />
      <Stack.Screen
        options={{headerShown: false, statusBarColor: '#BE071C'}}
        name="PickingList"
        component={PickingList}
      />
      <Stack.Screen
        options={{headerShown: false, statusBarColor: '#BE071C'}}
        name="KonfirmasiItem"
        component={KonfirmasiItem}
      />
      <Stack.Screen
        options={{headerShown: false, statusBarColor: '#BE071C'}}
        name="Konsolidasi"
        component={Konsolidasi}
      />
      <Stack.Screen
        options={{headerShown: false, statusBarColor: '#BE071C'}}
        name="PrintLabel"
        component={PrintLabel}
      />
      <Stack.Screen
        options={{headerShown: false, statusBarColor: '#BE071C'}}
        name="QRCodeScanner"
        component={QRCodeScanner}
      />
      <Stack.Screen
        options={{headerShown: false, statusBarColor: '#BE071C'}}
        name="PrintLabelStock"
        component={PrintLabelStock}
      />
      <Stack.Screen
        options={{headerShown: false, statusBarColor: '#BE071C'}}
        name="ProcessPacking"
        component={ProcessPacking}
      />
      <Stack.Screen
        options={{headerShown: false, statusBarColor: '#BE071C'}}
        name="PreviewPacking"
        component={PreviewPacking}
      />
      <Stack.Screen
        options={{headerShown: false, statusBarColor: '#BE071C'}}
        name="PreviewQRCode"
        component={PreviewQRCode}
      />
      <Stack.Screen
        options={{headerShown: false, statusBarColor: '#BE071C'}}
        name="PrintPackagingLabel"
        component={PrintPackagingLabel}
      />
    </Stack.Navigator>
  );
}
