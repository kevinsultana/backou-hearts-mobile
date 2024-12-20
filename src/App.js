import {NavigationContainer} from '@react-navigation/native';

import Navigator from './routes/route';
import {GlobalProvider} from './context/GlobalContext';

export default function App() {
  return (
    <GlobalProvider>
      <NavigationContainer>
        <Navigator />
      </NavigationContainer>
    </GlobalProvider>
  );
}
