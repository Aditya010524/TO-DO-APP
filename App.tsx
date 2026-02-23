import { StyleSheet, View , TextInput, Text, TouchableOpacity, FlatList, ActivityIndicator} from 'react-native'
import React , {useEffect, useState}from 'react'
import ToDoItem from '../Test/src/component/TodoItem'
import saveTodo ,{loadTodo} from './src/utils/storage'


const App = () => {
  const [text, setText] = useState('');
  const [toDo, setToDo] = useState([])
  const [isloading , setIsLoading] = useState(false)

    useEffect(()=>{
    init();
  },[])

  useEffect(()=>{
 saveTodo(toDo)
  },[toDo])


  const init = async()=>{
    setIsLoading(true)
    try {
      const saved = await loadTodo();
      setToDo(saved)
    } catch (error) {
      console.log(error)
    }finally{
      setIsLoading(false)
    }

  }
  const handleAdd = () =>{
    if(!text.trim)return;
    setToDo([{id: Date.now().toString() , title : text , done : false},...toDo ])
    console.log(toDo);
  }
  const deleteToDo = (id)=>{
    console.log("delete function called")
   setToDo(
     toDo.filter(toDo =>toDo.id !==id)
   )
  }
  const onComplete = (id)=>{
    console.log("marking complete")
setToDo(toDo.map(toDo =>
  toDo.id === id ? {...toDo , done : !toDo.done} : toDo
))
console.log(toDo)
  }
  if(isloading){
    return <ActivityIndicator size= 'large'/>
  }
  return (
    <View style = {styles.container}>
      <View style = {styles.header}>
        <Text style = {styles.headerText}>TODO APP</Text>
      </View>
      <View style = {styles.row}>
        <TextInput
        style = {styles.input}
        placeholder = "please enter your todo"
        onChangeText={setText}
        />
        <TouchableOpacity onPress={()=>handleAdd()} style = {styles.addBtn}>
          <Text style = {styles.addText}>ADD</Text>
        </TouchableOpacity>
      </View>
      <FlatList
      data={toDo}
      keyExtractor={(item)=>item.id}
      renderItem={({item})=>(
        <ToDoItem
        item = {item}
        onDelete = {deleteToDo}
        onComplete = {onComplete}/>
        
      )}
      ListEmptyComponent={<Text>no todos yet</Text>}
      />
      
    </View>
  )
}

export default App

const styles = StyleSheet.create({
  container : {
    flex: 1,
  },
  header:{
    height:60,
alignItems:'center',
justifyContent:'center',
backgroundColor:"lightblue",
  },
  headerText:{
 fontSize:20,
 fontWeight:'bold'
  },
  row:{
  padding:5,

  },
  input : {
    borderWidth:2,
    borderColor:'black',
    borderRadius:5
  },
  addBtn:{
    height:40,
    margin:5,
    backgroundColor:'lightblue',
    borderRadius:10,
    alignItems:'center',
    justifyContent:'center'
  },
  addText:{
     fontSize:20,
 fontWeight:'bold'

  }

})