import {View, FlatList, Text, StyleSheet, TouchableOpacity, TextInput} from 'react-native';
import {useState, useEffect} from 'react';
import Api from '../componentes/Api';

import Usuario from '../componentes/Usuario';
import { useNavigation } from '@react-navigation/native';


export default function TelaCad(){
const navigation = useNavigation();

const [nome, setNome]= useState("");
const [cpf, setCpf]= useState("");
const [saldo, setSaldo]= useState("");


    return(
        <View style={styles.container}>
            <Text style={styles.titulo}>Cadastro dos Usuários</Text>

            <View style={styles.bloco}>
                <TextInput 
                    placeholder='Digite seu Nome'
                    value={nome}
                    onChangeText={(value)=>setNome(value)}
                     style={styles.input}
                />
                <TextInput
                    placeholder='Digite seu CPF'
                    value={cpf}
                    onChangeText={(value)=>setCpf(value)}
                      style={styles.input}
                />
                <TextInput
                    placeholder='Digite seu Saldo'
                    value={saldo}
                    onChangeText={(value)=>setSaldo(value)}
                    style={styles.input}
                />



                <TouchableOpacity style={styles.btn}>
                    <Text style={styles.txtBtn} onPress={async ()=>{
                        try{
                            const resp = await Api.post('usuarios',{
                                nome:nome,
                                cpf:cpf,
                                saldo:saldo
                            });
                            alert(JSON.stringify(resp.data.message));
                            navigation.navigate('ListarUsuarios' as never);
                        }catch{alert("Deu Erro");

                             } }  }>Cadastrar</Text>
                </TouchableOpacity>

            </View>
        </View>
    )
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
    alignItems:'center'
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


  titulo: {
      fontSize:30,
      fontWeight:'bold',
      textAlign: 'center',
      marginLeft:20,
      marginBottom:30,
  
  },


 input: {
    width:'80%',
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ced4da",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },


   


});
