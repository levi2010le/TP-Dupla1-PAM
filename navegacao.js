import * as React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from
'@react-navigation/bottom-tabs';
const Tab = createBottomTabNavigator();

import Tela1 from './Tela1';
import Tela2 from './Tela2';
import Tela3 from './Tela3';

export default function Navegacao() {
 return (
 <NavigationContainer>
 <Tab.Navigator>
 <Tab.Screen name="Tela1" component={Tela1} options={{ title:
"Saldado" }} />
 <Tab.Screen name="Tela2" component={Tela2} options={{ title:
"Doces" }} />
 <Tab.Screen name="Tela3" component={Tela3} options={{ title:
"Bebidas" }} />
 </Tab.Navigator>
 </NavigationContainer>
 );

}

