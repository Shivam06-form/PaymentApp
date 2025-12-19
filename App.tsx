import { SafeAreaProvider } from 'react-native-safe-area-context';
import MainPage from './src/screens/MainPage';
import Navigation from './src/screens/Navigation';
import { Provider } from 'react-redux';
import store from './src/hooks/Redux';

function App() {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <Navigation />
      </Provider>
    </SafeAreaProvider>
  );
}

export default App;
