import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const TodoItem = ({item,onDelete, onComplete}) => {
  return (
    <View style = {styles.item}>
      <TouchableOpacity>
        <Text style = {[styles.text,item.done && styles.done]}>{item.title}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={()=>onComplete(item.id)}>
        <Text style = {styles.markdonetext}>MARK DONE</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={()=>onDelete(item.id)}>
        <Text style = {styles.delete}>DELETE</Text>
      </TouchableOpacity>
    </View>
  )
}

export default TodoItem

const styles = StyleSheet.create({
    item:{
        flexDirection:'row',
        padding:15,
        borderWidth:1,
        marginBottom:5,
        borderRadius:10,
        justifyContent:'space-between'
    },
    text:{
        fontSize:16
    },
    delete:{
        color:'red',
    },
    markdonetext:{
        color:'green'
    },
    done:{
        textDecorationLine : 'line-through'
    }
})