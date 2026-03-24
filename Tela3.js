import { StyleSheet, View } from 'react-native';
import { Card } from 'react-native-paper';
import Cardfoods from './components/cardfoods';
import Cardalimentos from './components/cardalimentos';

export default function App() {
  return (
    <View style={styles.container}>
      <Card style={styles.topCard}>
          <Cardfoods imagemSource={require('./assets/promocaobebidas.png')} />
      </Card>
      
      <View style={styles.rowContainer}>
        <View style={styles.column}>
          <Card style={styles.cardMargin}>
              <Cardalimentos 
                imagemSource={require('./assets/agua.png')} 
                texto="Agua R$5,00"
              />
          </Card>
          <Card style={styles.cardMargin}>
              <Cardalimentos 
                imagemSource={require('./assets/skcol.png')}
                texto="Cerveja R$6,50"
              />
          </Card>
        </View>

        <View style={styles.column}>
          <Card style={styles.cardMargin}>
              <Cardalimentos 
                imagemSource={require('./assets/sucos.png')}
                texto="Sucos R$6,00" 
              />
          </Card>
          <Card style={styles.cardMargin}>
              <Cardalimentos 
                imagemSource={require('./assets/refris.png')}
                texto="Refris R$6,50"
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