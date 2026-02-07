import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput } from 'react-native';
import Login from './screens/Login';
import Register from './screens/Register';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Dashboard from './screens/Dashboard';





export default function App() {


  const CScreen = createNativeStackNavigator();



  return (
    
      <NavigationContainer>
        <CScreen.Navigator  initialRouteName="login">

          

          <CScreen.Screen name = "register" component={Register}/>
          <CScreen.Screen name = "login" component={Login} />
          <CScreen.Screen name ="dashboard" component={Dashboard} />
          



        </CScreen.Navigator>



      </NavigationContainer>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
