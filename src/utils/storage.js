import AsyncStorage from "@react-native-async-storage/async-storage";
const KEY = 'toDo'

const saveTodo = (toDo)=>
AsyncStorage.setItem(
    KEY,
    JSON.stringify(toDo)
)


export const loadTodo = async()=>{
  try {
     const data = await AsyncStorage.getItem(KEY)
     return data ? JSON.parse(data) : []
  }catch (error) {
    console.log(error)
  }
}
export default saveTodo;