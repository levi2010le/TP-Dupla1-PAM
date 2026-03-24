import { StyleSheet, Text, View } from 'react-native';
import { Card } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Importando os ícones
import { MaterialCommunityIcons } from '@expo/vector-icons';

import Cardhome from './components/cardhome';
import Cardtexthome from './components/cardtexthome';
import Tela1 from './Tela1';
import Tela2 from './Tela2';
import Tela3 from './Tela3';

const Tab = createBottomTabNavigator();

function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.paragraph}>KL foods</Text>
      <Card>
        <Cardhome />
      </Card>
      <Card>
        <Cardtexthome
        texto="Bem-vindo ao KL Foods! 🍴
        Aqui você encontra os melhores salgados, doces e bebidas preparados com muito sabor e qualidade. Escolha sua categoria favorita e aproveite nossas delícias feitas especialmente para você!"
        />
      </Card>
    </View>
  );
}

export default function Navega() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerStyle: {
            backgroundColor: '#EB1B1B',
          },
          headerTintColor: '#ffffff', 
          tabBarStyle: { 
            backgroundColor: '#EB1B1B',
            borderTopWidth: 0,
            height: 60,
            paddingBottom: 8
          },
          tabBarActiveTintColor: '#FECD2B', 
          tabBarInactiveTintColor: '#ffffff', 
          tabBarIcon: ({ color, size }) => {
            let iconName;

            if (route.name === 'home') {
              iconName = 'home';
            } else if (route.name === 'Tela1') {
              iconName = 'food-croissant';
            } else if (route.name === 'Tela2') {
              iconName = 'cookie';
            } else if (route.name === 'Tela3') {
              iconName = 'cup-water';
            }

            return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="home" component={App} options={{ title: "Início" }} />

        <Tab.Screen name="Tela1" component={Tela1} options={{ title: "Salgado" }} />

        <Tab.Screen name="Tela2" component={Tela2} options={{ title: "Doces" }} />
        
        <Tab.Screen name="Tela3" component={Tela3} options={{ title: "Bebidas" }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#de2c2c',
    padding: 8,
  },
  paragraph: {
    margin: 30,
    fontSize: 50,
    fontWeight: 'bold',
    textAlign: 'center',
    color: "#ffffff",
  },
});