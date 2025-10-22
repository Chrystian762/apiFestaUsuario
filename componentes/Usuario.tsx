import { Text, TouchableOpacity, View, StyleSheet,  } from "react-native";

interface propsUsuario{
    id:number,
    nome:string,
    cpf:string,
    saldo:number,
    onDelete?: () =>void,
    onEditar?: () => void,
}

export default function Usuario({id, nome, cpf, saldo, onDelete, onEditar}:propsUsuario) {
    return(
            <View style={styles.card}>
                <Text style={styles.texto}>Cod:{id}</Text>
                <Text style={styles.texto}>Nome: {nome}</Text>
                <Text style={styles.texto}>CPF: {cpf}</Text>
                <Text style={styles.texto}>Saldo: {saldo}</Text>

                <View style={styles.row}>
                    <TouchableOpacity style={styles.btn} onPress={onDelete}>
                        <Text style={styles.txtBtn}>Excluir</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.btn2} onPress={onEditar}>
                        <Text style={styles.txtBtn}>Editar</Text>
                    </TouchableOpacity>

                </View>
            
            </View>

    )
}

const styles = StyleSheet.create({

    card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    marginVertical: 10,
    marginHorizontal: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },

    row:{
        flexDirection:'row',
        justifyContent:'center',
        width:'80%'
    },

    btn: {
    backgroundColor:'blue',
    padding:15,
    marginTop:20,
    borderRadius:30,
    margin:10,
    },
    btn2: {
    backgroundColor:'grey',
    padding:15,
    marginTop:20,
    borderRadius:30,
    margin:10,
    },

      txtBtn: {
      textAlign:'center',
      fontSize:20,
      color:'white',
  },

  texto:{
    fontSize:25,
  }

});