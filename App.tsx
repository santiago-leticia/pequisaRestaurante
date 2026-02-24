import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Fiap</Text>
      <View style={styles.base}>
        <Text>Curso: Analise e Desenvolvimento de Sistemas</Text>
        <Text>RA: RM565799</Text>
        <Text>Nome: Leticia Santiago e Silva</Text>

        <Text>Tabela de Operadores Lógicos</Text>

        <table style={styles.tabela}>
          <tr style={styles.linha}>
            <th style={styles.headerCell}>A</th>
            <th style={styles.headerCell}>B</th>
            <th style={styles.headerCell}>&&</th>
            <th style={styles.headerCell}>||</th>
            <th style={styles.headerCell}>!</th>
            <th style={styles.headerCell}>^</th>
          </tr>
          <tr style={styles.linha}>
            <td style={styles.cell}>true</td>
            <td style={styles.cell}>false</td>
            <td style={styles.cell}>false</td>
            <td style={styles.cell}>true</td>
            <td style={styles.cell}>false</td>
            <td style={styles.cell}>true</td>
          </tr>
          <tr style={styles.linha}>
            <td style={styles.cell}>false</td>
            <td style={styles.cell}>true</td>
            <td style={styles.cell}>false</td>
            <td style={styles.cell}>true</td>
            <td style={styles.cell}>true</td>
            <td style={styles.cell}>false</td>
          </tr>
          <tr style={styles.linha}>
            <td style={styles.cell}>false</td>
            <td style={styles.cell}>false</td>
            <td style={styles.cell}>false</td>
            <td style={styles.cell}>false</td>
            <td style={styles.cell}>true</td>
            <td style={styles.cell}>false</td>
          </tr>
          <tr style={styles.linha}>
            <td style={styles.cell}>true</td>
            <td style={styles.cell}>true</td>
            <td style={styles.cell}>true</td>
            <td style={styles.cell}>true</td>
            <td style={styles.cell}>false</td>
            <td style={styles.cell}>false</td>
          </tr>
        </table>

      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',

  },
  base:{
    fontSize: 25,
    fontWeight: 'bold',
    width: '100%',
    height: '20%',
    color: 'blue',
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'space-around',

  },
  tabela:{
    borderWidth: 1,
    borderColor: 'black',
    width: '50%',
    justifyContent: 'space-around',
    height: '50%',
    backgroundColor: 'lightgray',
    borderRadius: 10,
    color: 'black',
  },
  linha:{
    borderWidth: 1,
    borderColor: 'black',
    right: 0,
    left: 0,
  },
  headerCell:{
    flex: 1,
    padding: 5,
    fontWeight: 'bold',
    textAlign: 'center',
    borderRightWidth: 5,
  },
  cell: {
    flex: 1,
    padding: 10,
    textAlign: 'center',
    borderRightWidth: 1,
  },
 
});
