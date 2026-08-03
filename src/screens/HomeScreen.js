
import React, {useState} from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, Alert, StatusBar } from 'react-native';
import { supabase } from '../lib/supabase';
import PlayerCard from '../components/PlayerCard';
import HighlightCard from '../components/HighlightCard';
import players from '../data/players';
import highlights from '../data/highlights';

// HomeScreen principal: encabezado, datos básicos, convocados y destacados
export default function HomeScreen({ usuario, onLogout }) {
const [alientos, setAlientos] = useState(0);
const [mostrarConvocados, setMostrarConvocados] = useState(true);
const [activeTab, setActiveTab] = useState('home');
const [mostrarDelanteros, setMostrarDelanteros] = useState(false);


const tabs=[
  { key: 'home', label: 'Home' },
  { key: 'espana', label: 'Espana' },
  { key: 'contact', label: 'Contacto' },
  { key: 'about', label: 'Acerca de' },
  ]
 
// Cierra la sesión en Supabase y avisa a App.js para volver al login
const handleLogout = async () => {
    await supabase.auth.signOut();
    onLogout();
  };

const handleAlentar = () => {
    setAlientos(alientos + 1);
    Alert.alert('¡Vamos Ecuador, sí se puede!');
  };

const handleContacto = () => {
    Alert.alert('Gracias por contactarme');

  };


  // Agrupar por 'categoria' (campo presente en src/data/players.js)
  const grouped = players.reduce((acc, p) => {
    const key = p.categoria || p.posicion || 'Otros';
    (acc[key] = acc[key] || []).push(p);
    return acc;
  }, {});

  return (
    <View style={[styles.root, { paddingTop: StatusBar.currentHeight || 24 }]}>       
      <ScrollView contentContainerStyle={styles.container}>
        {/* Saludo al usuario autenticado y cierre de sesión */}
        <View style={styles.userBar}>
          <Text style={styles.userText} numberOfLines={1}>Hola, {usuario}</Text>
          <TouchableOpacity onPress={handleLogout}>
            <Text style={styles.logoutText}>Cerrar sesión</Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'home' ? (
          <>
        {/* Encabezado con logo y títulos */}
         
         
        <View style={styles.headerBox}>
          <Image source={require('../../assets/logo-ecuador.png')} style={styles.logo} resizeMode="contain" />
          <Text style={styles.title}>Selección Ecuatoriana de Fútbol</Text>
          <Text style={styles.subtitle}>La Tri</Text>
      
        </View>

        {/* Información básica */}
        <View style={styles.infoBox}>
          <Text style={styles.infoItem}><Text style={styles.infoLabel}>Confederación: </Text>CONMEBOL</Text>
          <Text style={styles.infoItem}><Text style={styles.infoLabel}>Entrenador: </Text>Jorge Célico</Text>
          <Text style={styles.infoItem}><Text style={styles.infoLabel}>Estadio: </Text>Estadio Monumental (Guayaquil)</Text>
          <Text style={styles.infoItem}><Text style={styles.infoLabel}>Apodo: </Text>La Tri</Text>
        </View>

        {/* Botón interactivo pequeño y elegante */}
        <TouchableOpacity style={styles.cheerButton} onPress={handleAlentar} activeOpacity={0.85}>
          <Text style={styles.cheerText}>Alentar a La Tri({alientos})</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.cheerButton} onPress={() => setMostrarDelanteros(!mostrarDelanteros)}>
        <Text style={styles.cheerText}>{mostrarDelanteros ? 'Ver todos' : 'Mostrar delanteros'}</Text>
        </TouchableOpacity>

        {/* Datos destacados en 2 columnas */}
        <Text style={styles.sectionTitle}>Datos destacados</Text>
        <View style={styles.highlightsRow}>
          {highlights.map((h) => (
            <HighlightCard key={h.id} item={h} />
          ))}
        </View>

        {/* Convocados */}
        {mostrarConvocados && (        // ← nueva: "solo dibuja si el interruptor está en true"
          <> 
        <Text style={styles.sectionTitle}>Convocados de La Tri</Text>
        {/* Mostrar por sección en orden: Arqueros, Defensas, Mediocampistas, Delanteros */}
        {(mostrarDelanteros ?['Delanteros']:['Arqueros','Defensas','Mediocampistas','Delanteros']).map((section) => (
          grouped[section] ? (
            <View key={section} style={styles.positionSection}>
              <Text style={styles.positionTitle}>{section}</Text>
              <View style={styles.playersRow}>
                {grouped[section].map((p) => (
                  <PlayerCard key={p.id} player={p} />
                ))}
              </View>
            </View>
          ) : null
        ))}
        </>
        )}
         </>                                                          
        ) : activeTab === 'espana' ? (                                 
        <>
        <Text style={styles.sectionTitle}>Jugadores destacados</Text>
        <View style={styles.playersRow}>  
          {players.slice(0, 3).map((p) => (
            <PlayerCard key={p.id} player={p} />
          ))}
        </View>
        </>     
        ) : activeTab === 'contact' ? ( 
        <>
        <Text style={styles.infoItem}>
        <Text style={styles.infoLabel}>Correo Electrónico: </Text>marlonftc18@gmail.com</Text>            
         {/* Botón interactivo pequeño y elegante */}
        
        <TouchableOpacity style={styles.cheerButton} onPress={handleContacto} activeOpacity={0.85}>
        <Text style={styles.cheerText}>Contacto</Text>
        </TouchableOpacity>
        </>
        ): (<View style={styles.headerBox}>
          <Image source={require('../../assets/Marlonn.gif')} style={styles.gifPresentacion} resizeMode="contain" />
          <Text style={styles.title}>Selección Ecuatoriana de Fútbol</Text>
          <Text style={styles.subtitle}>La Tri</Text>
      
        </View>   
      )}           
        {/* Espacio final */}
        <View style={{ height: 36 }} />
      </ScrollView>
      {/* Barra de navegación inferior (fija, fuera del ScrollView) */}
      <View style={styles.bottomNav}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={[styles.navItem, isActive && styles.navItemActive]}
              onPress={() => setActiveTab(tab.key)}
            >
              <Text style={[styles.navText, isActive && styles.navTextActive]}>{tab.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: 'rgb(255, 254, 254)',
  },
  userBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fdfcfc',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 10,
  },
  userText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: '#000000',
  },
  logoutText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#CE1126',
  },
  container: {
    paddingTop: 8,
    paddingHorizontal: 16,
    paddingBottom: 24,
    backgroundColor: '#F8F8F8',
  },
  headerBox: {
    alignItems: 'center',
    marginBottom: 14,
    paddingTop: 2,
    paddingBottom: 2,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 2,
    paddingHorizontal: 12,
  },
  logo: {
    width: 300,
    height: 300,
    marginBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  infoBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 3,
  },
  infoItem: {
    fontSize: 15,
    marginBottom: 6,
  },
  infoLabel: {
    fontWeight: '700',
  },
  cheerButton: {
    backgroundColor: '#CE1126',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 14,
  },
  cheerText: {
    color: '#fff',
    fontWeight: '800',
    letterSpacing: 0.6,
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 8,
    marginTop: 8,
  },
  highlightsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  positionSection: {
    marginBottom: 12,
  },
  positionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0033A0',
    marginBottom: 8,
  },
  playersRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
    paddingVertical: 40,
    paddingHorizontal: 10,
  },
  navItem: {
    flex: 1,
    paddingVertical: 20,
    alignItems: 'center',
    borderRadius: 20,
  },
  navItemActive: {
    backgroundColor: '#f3f3f3',
  },
  navText: {
    color: '#666',
    fontWeight: '600',
    fontSize: 14,
  },
  navTextActive: {
    color: '#0033A0',
    fontWeight: '700',
  },
  gifPresentacion: {
  width: 280,
  height: 190,
  borderRadius: 50,
},
});
