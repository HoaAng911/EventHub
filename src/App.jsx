import { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AppNavigator from './navigation/AppNavigator';
import MenuDrawer from './screens/menu/MenuDrawer';
import { DEMO_ACCOUNT, FAKE_ACCOUNT } from './data/demoAccount';

// Font AirbnbCereal tải về từ repo tham chiếu bsdaoquang/eventhub (assets/fonts)
const FONT_SOURCES = {
  AirbnbCereal_W_Lt: require('../assets/fonts/AirbnbCereal_W_Lt.otf'),
  AirbnbCereal_W_Md: require('../assets/fonts/AirbnbCereal_W_Md.otf'),
  AirbnbCereal_W_Bd: require('../assets/fonts/AirbnbCereal_W_Bd.otf'),
  AirbnbCereal_W_XBd: require('../assets/fonts/AirbnbCereal_W_XBd.otf'),
};

export default function App() {
  const [fontsLoaded, fontError] = useFonts(FONT_SOURCES);
  const [registeredUser, setRegisteredUser] = useState(DEMO_ACCOUNT);
  const [menuOpen, setMenuOpen] = useState(false);

  if (!fontsLoaded && !fontError) {
    return (
      <View style={styles.fontLoading}>
        <ActivityIndicator size="large" color="#5669FF" />
      </View>
    );
  }

  const handleRegister = ({ name, email, password }) => {
    setRegisteredUser({
      name,
      email: email.trim().toLowerCase(),
      password,
    });
  };

  const handleLogin = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const isDemo =
      normalizedEmail === DEMO_ACCOUNT.email &&
      password === DEMO_ACCOUNT.password;
    const isFake =
      normalizedEmail === FAKE_ACCOUNT.email &&
      password === FAKE_ACCOUNT.password;
    const hasValidCredentials =
      isDemo ||
      isFake ||
      (registeredUser &&
        registeredUser.email === normalizedEmail &&
        registeredUser.password === password);

    if (!hasValidCredentials) {
      return {
        success: false,
        message: 'Email hoặc mật khẩu chưa đúng. Vui lòng thử lại.',
      };
    }

    return { success: true };
  };

  return (
    <SafeAreaProvider>
      <AppNavigator
        onLogin={handleLogin}
        onRegister={handleRegister}
        onOpenMenu={() => setMenuOpen(true)}
      />
      <MenuDrawer visible={menuOpen} onClose={() => setMenuOpen(false)} />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  fontLoading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
});

