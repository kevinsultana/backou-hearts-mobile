import {NavigationContainer} from '@react-navigation/native';

import Navigator from './routes/route';
import {GlobalProvider} from './context/GlobalContext';
import Toast from 'react-native-toast-message';

export default function App() {
  return (
    <GlobalProvider>
      <NavigationContainer>
        <Navigator />
        <Toast />
      </NavigationContainer>
    </GlobalProvider>
  );
}
