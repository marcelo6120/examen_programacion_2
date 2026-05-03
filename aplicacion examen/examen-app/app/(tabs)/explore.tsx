import React, { useEffect, useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { actualizarProducto, crearProducto, eliminarProducto, getProductos, buscarProducto } from '../../services/api';

interface ItemData {
  id: number;
  nombre: string;
  tarea: string;
  nota: number;
  categoria: string;
  registro: string;
}

export default function ExploreScreen() {
  const [items, setItems] = useState<ItemData[]>([]);
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [filtro, setFiltro] = useState('');
  const [nombre, setNombre] = useState<string>( '' );
  const [tarea, setTarea] = useState<string>( '' );
  const [nota, setNota] = useState<number>( 0 );
  const [categoria, setCategoria] = useState<string>( '' );
  const [registro, setRegistro] = useState<string>( '' );

  useEffect(() => { cargarData(); }, []);

  const cargarData = async () => {
    try {
      const res = await getProductos();
      setItems(res.data);
    } catch (e) { console.log("Error", e); }
  };

  const handleBusqueda = async (texto: string) => {
    setFiltro(texto);
    try {
      if (texto.trim().length > 0) {
        const res = await buscarProducto(texto);
        setItems(res.data);
      } else {
        cargarData();
      }
    } catch (e) { console.log("Error buscando", e); }
  };

  const handleAccion = async () => {
    const payload = { nombre, tarea, nota, categoria, registro };
    try {
      if (editandoId) {
        await actualizarProducto({ id: editandoId, ...payload });
        setEditandoId(null);
      } else {
        await crearProducto(payload);
      }
    setNombre('');
    setTarea('');
    setNota(0);
    setCategoria('');
    setRegistro('');
      setFiltro('');
      cargarData();
      Alert.alert("Éxito", "Datos actualizados");
    } catch (e) { Alert.alert("Error", "Problema con el servidor"); }
  };

  const prepararEdicion = (item: ItemData) => {
    setEditandoId(item.id);
    setNombre(item.nombre);
    setTarea(item.tarea);
    setNota(item.nota);
    setCategoria(item.categoria);
    setRegistro(item.registro);
  };

  const handleEliminar = async (id: number) => {
    Alert.alert("Eliminar", "¿Seguro?", [
      { text: "No" },
      { text: "Sí", onPress: async () => {
          await eliminarProducto(id);
          cargarData();
      }}
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>listado</Text>

      <View style={styles.searchContainer}>
        <TextInput 
          placeholder="🔍 Buscar por nombre..." 
          value={filtro}
          onChangeText={handleBusqueda}
          style={styles.searchInput}
        />
      </View>
      
      <View style={styles.form}>
        <TextInput 
          placeholder="NOMBRE" 
          value={nombre} 
          onChangeText={(v) => setNombre(v)} 
          style={styles.input} 
          
        />
        <TextInput 
          placeholder="TAREA" 
          value={tarea} 
          onChangeText={(v) => setTarea(v)} 
          style={styles.input} 
          
        />
        <TextInput 
          placeholder="NOTA" 
          value={nota.toString()} 
          onChangeText={(v) => setNota(Number(v))} 
          style={styles.input} 
          keyboardType="numeric"
        />
        <TextInput 
          placeholder="CATEGORIA" 
          value={categoria} 
          onChangeText={(v) => setCategoria(v)} 
          style={styles.input} 
          
        />
        <TextInput 
          placeholder="REGISTRO" 
          value={registro} 
          onChangeText={(v) => setRegistro(v)} 
          style={styles.input} 
          
        />
        <Button 
          title={editandoId ? "Actualizar" : "Guardar"} 
          onPress={handleAccion}
          color={editandoId ? "#f39c12" : "#27ae60"}
        />
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{flex: 1}}>
            <Text style={styles.itemText}>nombre: {item.nombre}</Text>
            <Text style={styles.itemText}>tarea: {item.tarea}</Text>
            <Text style={styles.itemText}>nota: {item.nota}</Text>
            <Text style={styles.itemText}>categoria: {item.categoria}</Text>
            <Text style={styles.itemText}>registro: {item.registro}</Text>
            </View>
            <View style={styles.buttons}>
              <TouchableOpacity onPress={() => prepararEdicion(item)} style={styles.editBtn}>
                <Text style={{color: 'white'}}>✏️</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleEliminar(item.id)} style={styles.deleteBtn}>
                <Text style={{color: 'white'}}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No hay resultados</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 25, backgroundColor: '#f5f5f5', paddingTop: 60 },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  searchContainer: { marginBottom: 15 },
  searchInput: { backgroundColor: '#fff', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#ddd' },
  form: { marginBottom: 30, backgroundColor: '#fff', padding: 15, borderRadius: 10, elevation: 3 },
  input: { borderBottomWidth: 1, borderColor: '#ccc', marginBottom: 15, padding: 8 },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 10, flexDirection: 'row', alignItems: 'center', elevation: 1 },
  itemText: { fontSize: 14, color: '#333' },
  buttons: { flexDirection: 'row' },
  editBtn: { backgroundColor: '#3498db', padding: 8, borderRadius: 5, marginRight: 5 },
  deleteBtn: { backgroundColor: '#e74c3c', padding: 8, borderRadius: 5 },
  emptyText: { textAlign: 'center', marginTop: 20, color: '#999' }
});