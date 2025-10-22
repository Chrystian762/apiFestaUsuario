import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {

  const navigation = useNavigation();
  return (


    <View style={styles.container}>
      <Text style={styles.titulo}>Gerenciador de Festa</Text>

          <View style={styles.bloco}>

              <TouchableOpacity style={styles.btn}
              onPress={()=>navigation.navigate('ListarUsuarios' as never)}>
                  <Text style={styles.txtBtn}>Usuários</Text>
              </TouchableOpacity>

      

          </View>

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

      bloco: {

    width:'100%',
  },


    titulo: {
      fontSize:35,
      fontWeight:'bold',
  
  },

  txtBtn: {
      textAlign:'center',
      fontSize:20,
      color:'white',
      fontWeight:'bold',
  },

  btn: {
    backgroundColor:'blue',
    marginLeft:'10%',
    marginRight:'10%',
    marginTop:20,
    padding:20,
    borderRadius:30,
    },


 

   


    


});
