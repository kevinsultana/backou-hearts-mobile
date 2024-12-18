import {createNativeStackNavigator} from '@react-navigation/native-stack';

import SplashScreen from '../Screens/SplashScreen';
import Login from '../Screens/Login';
import PackingList from '../Screens/PackingList';
import PickingList from '../Screens/PickingList';
import ForgotPassword from '../Screens/ForgotPassword';
import VerificationCode from '../Screens/VerificationCode';
import KonfirmasiItem from '../Screens/KonfirmasiItem';
import Konsolidasi from '../Screens/Konsolidasi';
import PrintLabel from '../Screens/PrintLabel';
import QRCodeScanner from '../Screens/QRCodeScanner';
import PrintLabelStock from '../Screens/PrintLabelStock';
import ProcessPacking from '../Screens/ProcessPacking';
import PreviewPacking from '../Screens/PreviewPacking';
import PreviewQRCode from '../Screens/PreviewQRCode';
import PrintPackagingLabel from '../Screens/PrintPackagingLabel';
import Home from '../Screens/Home';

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
