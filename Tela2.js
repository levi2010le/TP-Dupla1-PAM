import { StyleSheet, View } from 'react-native';
import { Card } from 'react-native-paper';
import Cardfoods from './components/cardfoods';
import Cardalimentos from './components/cardalimentos';

export default function App() {
  return (
    <View style={styles.container}>
      <Card style={styles.topCard}>
          <Cardfoods imagemSource={require('./assets/promocaodoces.png')} />
      </Card>
      
      <View style={styles.rowContainer}>
        <View style={styles.column}>
          <Card style={styles.cardMargin}>
              <Cardalimentos 
                imagemSource={require('./assets/bejinho.png')} 
                texto="Bejinho R$1,00"
              />
          </Card>
          <Card style={styles.cardMargin}>
              <Cardalimentos 
                imagemSource={require('./assets/brigadeiro.png')}
                texto="Brigadeiro R$1,00"
              />
          </Card>
        </View>

        <View style={styles.column}>
          <Card style={styles.cardMargin}>
              <Cardalimentos 
                imagemSource={require('./assets/morango.png')}
                texto="Morangin R$1,00"
              />
          </Card>
          <Card style={styles.cardMargin}>
              <Cardalimentos 
               imagemSource={require('./assets/acai.png')}
                texto="Acai R$15,00"
              />
          </Card>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#de2c2c',
    padding: 10,
    paddingTop: 50, 
  },
  topCard: {
    marginBottom: 15,
    elevation: 4,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  column: {
    flex: 1,
    marginHorizontal: 5,
  },
  cardMargin: {
    marginBottom: 10,
    elevation: 2,
  }
});