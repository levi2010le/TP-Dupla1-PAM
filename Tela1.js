import { StyleSheet, View } from 'react-native';
import { Card } from 'react-native-paper';
import Cardfoods from './components/cardfoods';
import Cardalimentos from './components/cardalimentos';

export default function App() {
  return (
    <View style={styles.container}>
      <Card style={styles.topCard}>
          <Cardfoods imagemSource={require('./assets/promocaosalgados.png')} />
      </Card>
      
      <View style={styles.rowContainer}>
        <View style={styles.column}>
          <Card style={styles.cardMargin}>
              <Cardalimentos 
                imagemSource={require('./assets/coxinha.png')} 
                texto="Coxinha R$5,00"
              />
          </Card>
          <Card style={styles.cardMargin}>
              <Cardalimentos 
                imagemSource={require('./assets/esfirra.png')}
                texto="Esfirra R$6,50"
              />
          </Card>
        </View>

        <View style={styles.column}>
          <Card style={styles.cardMargin}>
              <Cardalimentos 
                imagemSource={require('./assets/paodequeijo.png')}
                texto="Quejinho R$5,00" 
              />
          </Card>
          <Card style={styles.cardMargin}>
              <Cardalimentos 
                imagemSource={require('./assets/baquetapresunto.png')}
                texto="Cigarrete R$8,00"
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