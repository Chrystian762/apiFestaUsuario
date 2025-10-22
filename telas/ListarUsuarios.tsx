import {View, FlatList, Text, StyleSheet, TouchableOpacity, Alert} from 'react-native';
import {useState, useEffect} from 'react';
import Api from '../componentes/Api';
import Usuario from '../componentes/Usuario';
import { useNavigation } from '@react-navigation/native';

export default function ListarUsuarios() {
      type UsuarioType = {id:number, nome:string, cpf:string, saldo:number};


  const navigation = useNavigation();

    const [usuarios, setUsuario] = useState<any[]>([]);

    


    async function buscaUsuario(){
     const resposta = await Api.get('usuarios');
     setUsuario(resposta.data);
        
    }


    async function excluir(id: number){
      try{
        await Api.delete(`usuarios/${id}`);
        Alert.alert ('Sucesso', 'usuario excluido com sucesso!');
         setUsuario(usuarios.filter(c => c.id !== id));
      }catch (error){
        Alert.alert('Erro', 'Não foi possivel excluir o usuario.')
      }
    }

    useEffect(() => {
        buscaUsuario();
    });

   


    function editar(item : UsuarioType){
      navigation.navigate('TelaEditar' as never, {usuario : item} as never);
    }

  return (

    <View style={styles.container}>
     
     
        <Text style={styles.titulo}>Lista de Usuários</Text>

     

        
        
        <FlatList
            
            data={usuarios}
            keyExtractor={(item) => item.id}
            renderItem={({item}) => <Usuario id={item.id} nome={item.nome} cpf={item.cpf} saldo={item.saldo} onDelete={()=>excluir(item.id)} onEditar={()=>editar(item)}/>}
        />

        <TouchableOpacity style={styles.button}  onPress={()=>navigation.navigate('TelaCad' as never)}>  
           <Text style={styles.txtBtn}>Cadastrar Novo Usuário</Text>
        </TouchableOpacity>

        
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

    titulo: {
      fontSize:35,
      fontWeight:'bold',
      textAlign: 'center',
      marginLeft:20,
  
  },

       bloco: {

    width:'100%',
  },

   btn: {
    backgroundColor:'blue',
    marginLeft:'10%',
    marginRight:'10%',
    marginTop:20,
    padding:20,
    borderRadius:30,
    },

     txtBtn: {
      textAlign:'center',
      fontSize:20,
      color:'white',
  },

    button:{
    backgroundColor:'blue',
    marginLeft:'10%',
    marginRight:'10%',
    marginTop:20,
    marginBottom:40,
    padding:20,
    borderRadius:30,
    },




});
