import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import PackingList from '../screens/ProsesPacking/PackingList';
import PickingList from '../screens/ProsesPacking/PickingList';
import KonfirmasiItem from '../screens/ProsesPacking/KonfirmasiItem';
import Konsolidasi from '../screens/ProsesPacking/Konsolidasi';
import PrintLabel from '../screens/PrintLabel';
import PrintLabelStock from '../screens/PrintLabelStock';
import ProcessPacking from '../screens/ProsesPacking/ProcessPacking';
import PreviewPacking from '../screens/ProsesPacking/PreviewPacking';
import PreviewQRCode from '../screens/ProsesPacking/PreviewQRCode';
import PrintPackagingLabel from '../screens/ProsesPacking/PrintPackagingLabel';
import SplashScreen from '../screens/Auth/SplashScreen';
import LihatDokumenPacking from '../screens/ProsesPacking/DetailPacking/LihatDokumenPacking';
import UbahDokumentPacking from '../screens/ProsesPacking/DetailPacking/UbahDokumentPacking';

// bottom tabs
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import NotificationIcon from 'react-native-vector-icons/MaterialIcons';
import Home from '../screens/BottomTabs/Home';
import CalendarEvent from '../screens/BottomTabs/CalendarEvent';
// import QrCodeScanner from '../screens/BottomTabs/QrCodeScanner';
import Notification from '../screens/BottomTabs/Notification';
import Profile from '../screens/BottomTabs/Profile';

// Auth
import Login from '../screens/Auth/Login';
import NewPassword from '../screens/Auth/NewPassword';
import VerificationCode from '../screens/Auth/VerificationCode';
import ForgotPassword from '../screens/Auth/ForgotPassword';
import PrintLabelDokumenPC from '../screens/ProsesPacking/DetailPacking/PrintLabelDokumenPC';
import DetailRiwayat from '../screens/ProsesPacking/DetailPacking/DetailRiwayat';

//item Location
import ItemLocationMaintenance from '../screens/ItemLocationMaintenance/ItemLocationMaintenance';
import Dashboard from '../screens/ItemLocationMaintenance/Dashboard/Dashboard';
import LocationMaintenance from '../screens/ItemLocationMaintenance/LocationMaintenance/LocationMaintenance';
import ItemLocation from '../screens/ItemLocationMaintenance/Dashboard/ItemLocation';
import LihatDetailItem from '../screens/ItemLocationMaintenance/LocationMaintenance/LihatDetailItem';
import UbahTambahanItem from '../screens/ItemLocationMaintenance/LocationMaintenance/UbahTambahanItem';
import UbahPindahItem from '../screens/ItemLocationMaintenance/LocationMaintenance/UbahPindahItem';
import PrinterSelection from '../screens/ItemLocationMaintenance/LocationMaintenance/PrinterSelection';
import PreviewPrinter from '../screens/ItemLocationMaintenance/LocationMaintenance/PreviewPrinter';
import StockOpname from '../screens/StockOpname/StockOpname';
import LihatDataStockOpname from '../screens/StockOpname/LihatDataStockOpname';
import UbahDataStockOpname from '../screens/StockOpname/UbahDataStockOpname';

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
      {/* <Tab.Screen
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
      /> */}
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
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="DetailRiwayat"
        component={DetailRiwayat}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="ItemLocationMaintenance"
        component={ItemLocationMaintenance}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="ItemLocation"
        component={ItemLocation}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="Dashboard"
        component={Dashboard}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="LocationMaintenance"
        component={LocationMaintenance}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="LihatDetailItem"
        component={LihatDetailItem}
      />

      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="UbahTambahanItem"
        component={UbahTambahanItem}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="UbahPindahItem"
        component={UbahPindahItem}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="PrinterSelection"
        component={PrinterSelection}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="PreviewPrinter"
        component={PreviewPrinter}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="StockOpname"
        component={StockOpname}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="LihatDataStockOpname"
        component={LihatDataStockOpname}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          statusBarBackgroundColor: '#BE071C',
          statusBarStyle: 'light',
        }}
        name="UbahDataStockOpname"
        component={UbahDataStockOpname}
      />
    </Stack.Navigator>
  );
}
