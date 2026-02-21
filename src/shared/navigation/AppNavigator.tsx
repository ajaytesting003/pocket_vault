import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DashboardScreen } from '@/features/dashboard/presentation/DashboardScreen';
import { AccountScreen } from '@/features/accounts/presentation/AccountScreen';
import { AnalyticsScreen } from '@/features/analytics/presentation/AnalyticsScreen';
import { SettingsScreen } from '@/features/settings/presentation/SettingsScreen';
import { AddTransactionScreen } from '@/features/transactions/presentation/AddTransactionScreen';
import { Pressable, Text } from 'react-native';

const Tab = createBottomTabNavigator();
const Root = createNativeStackNavigator();

const HomeTabs = () => (
  <Tab.Navigator>
    <Tab.Screen name="Dashboard" component={DashboardScreen} />
    <Tab.Screen name="Account" component={AccountScreen} />
    <Tab.Screen name="Analytics" component={AnalyticsScreen} />
    <Tab.Screen name="Settings" component={SettingsScreen} />
  </Tab.Navigator>
);

export const AppNavigator = () => (
  <NavigationContainer>
    <Root.Navigator>
      <Root.Screen
        name="Home"
        component={HomeTabs}
        options={({ navigation }) => ({
          headerRight: () => (
            <Pressable onPress={() => navigation.navigate('AddTransaction')}>
              <Text style={{ color: '#2563EB', fontWeight: '700' }}>+ Add</Text>
            </Pressable>
          )
        })}
      />
      <Root.Screen name="AddTransaction" component={AddTransactionScreen} />
    </Root.Navigator>
  </NavigationContainer>
);
