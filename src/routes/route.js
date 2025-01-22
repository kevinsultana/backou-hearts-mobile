import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  createBottomTabNavigator,
  SceneStyleInterpolators,
} from '@react-navigation/bottom-tabs';

import PackingList from '../screens/PackingList';
import PickingList from '../screens/PickingList';
import KonfirmasiItem from '../screens/KonfirmasiItem';
import Konsolidasi from '../screens/Konsolidasi';
import PrintLabel from '../screens/PrintLabel';
import QRCodeScanner from '../screens/QRCodeScanner';
import PrintLabelStock from '../screens/PrintLabelStock';
import ProcessPacking from '../screens/ProcessPacking';
import PreviewPacking from '../screens/PreviewPacking';
import PreviewQRCode from '../screens/PreviewQRCode';
import PrintPackagingLabel from '../screens/PrintPackagingLabel';
import SplashScreen from '../screens/SplashScreen';
import LihatDokumenPacking from '../screens/LihatDokumenPacking';
import UbahDokumentPacking from '../screens/UbahDokumentPacking';

// bottom tabs
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import NotificationIcon from 'react-native-vector-icons/MaterialIcons';
import Home from '../screens/BottomTabs/Home';
import CalendarEvent from '../screens/BottomTabs/CalendarEvent';
import QrCodeScanner from '../screens/BottomTabs/QrCodeScanner';
import Notification from '../screens/BottomTabs/Notification';
import Profile from '../screens/BottomTabs/Profile';

// Auth
import Login from '../screens/Auth/Login';
import NewPassword from '../screens/Auth/NewPassword';
import VerificationCode from '../screens/Auth/VerificationCode';
import ForgotPassword from '../screens/Auth/ForgotPassword';
import PrintLabelDokumenPC from '../screens/PrintLabelDokumenPC';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {backgroundColor: 'white', height: 70},
        animation: 'fade',
      }}>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({focused}) => (
            <Icon name="home" size={24} color={focused ? 'red' : 'gray'} />
          ),
        }}
      />
      <Tab.Screen
        name="Event"
        component={CalendarEvent}
        options={{
          tabBarIcon: ({focused}) => (
            <Icon name="calendar" size={24} color={focused ? 'red' : 'gray'} />
          ),
        }}
      />
      <Tab.Screen
        name="Qr Code Scan"
        component={QrCodeScanner}
        options={{
          tabBarIcon: ({focused}) => (
            <Icon
              name="qrcode-scan"
              size={24}
              color={focused ? 'red' : 'gray'}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Notification"
        component={Notification}
        options={{
          tabBarIcon: ({focused}) => (
            <NotificationIcon
              name="notifications"
              size={24}
              color={focused ? 'red' : 'gray'}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarIcon: ({focused}) => (
            <Icon name="account" size={24} color={focused ? 'red' : 'gray'} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
export default function Navigator() {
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
          statusBarStyle: 'dark',
        }}
        name="BottomTabNavigator"
        component={BottomTabNavigator}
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
        name="LihatDokumenPacking"
        component={LihatDokumenPacking}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="UbahDokumenPacking"
        component={UbahDokumentPacking}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="PrintLabelDokumenPC"
        component={PrintLabelDokumenPC}
      />
    </Stack.Navigator>
  );
}
