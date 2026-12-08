import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen from '../screens/splash/SplashScreen';
import OnboardingScreen from '../screens/onboarding/OnboardingScreen';
import AuthScreen from '../screens/auth/AuthScreen';
import HomeScreen from '../screens/home/HomeScreen';
import EventDetailsScreen from '../screens/eventDetails/EventDetailsScreen';
import SearchScreen from '../screens/search/SearchScreen';
import FilterScreen from '../screens/filter/FilterScreen';
import MyProfileScreen from '../screens/profile/MyProfileScreen';
import NotificationScreen from '../screens/notification/NotificationScreen';
import ResetPasswordScreen from '../screens/auth/ResetPasswordScreen';
import VerificationScreen from '../screens/auth/VerificationScreen';
import EventsScreen from '../screens/events/EventsScreen';
import SeeAllEventsScreen from '../screens/events/SeeAllEventsScreen';
import MapViewScreen from '../screens/map/MapViewScreen';
import OrganizerProfileScreen from '../screens/organizer/OrganizerProfileScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator({ onLogin, onRegister, onOpenMenu }) {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Auth">
          {(props) => <AuthScreen {...props} onLogin={onLogin} onRegister={onRegister} />}
        </Stack.Screen>
        <Stack.Screen name="Home">
          {(props) => <HomeScreen {...props} onOpenMenu={onOpenMenu} />}
        </Stack.Screen>
        <Stack.Screen name="EventDetails" component={EventDetailsScreen} />
        <Stack.Screen name="Search" component={SearchScreen} />
        <Stack.Screen name="Filter" component={FilterScreen} />
        <Stack.Screen name="MyProfile" component={MyProfileScreen} />
        <Stack.Screen name="Notification" component={NotificationScreen} />
        <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
        <Stack.Screen name="Verification" component={VerificationScreen} />
        <Stack.Screen name="Events" component={EventsScreen} />
        <Stack.Screen name="SeeAllEvents" component={SeeAllEventsScreen} />
        <Stack.Screen name="MapView" component={MapViewScreen} />
        <Stack.Screen name="OrganizerProfile" component={OrganizerProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

