import React from 'react';
import { View, Text, StyleSheet,TouchableOpacity, Alert, Image } from 'react-native';

// PlayerCard rediseñada: 2 columnas, número en fila superior (no absolute)
export default function PlayerCard({ player }) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => Alert.alert(player.nombre, `${player.posicion }- Camiseta #${player.numero}${player.club? `\nClub: ${player.club}` : ''}`)} activeOpacity={0.8}>
      <View style={styles.topRow}>
        {player.foto ? (<Image source={player.foto} style={styles.foto} resizeMode="cover" />) : (<Text style={styles.name}>{player.emoji}</Text>)}
        <View style={styles.numBoxInline}>
          <Text style={styles.numText}>#{player.numero}</Text>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={2} ellipsizeMode="tail">{player.nombre}</Text>
        <Text style={styles.position}>{player.posicion || player.position || ''}</Text>
        {player.categoria?<Text style={styles.categoria}>{player.categoria || player.category || ''}</Text>:null}
        {player.club? <Text style={styles.club}>{player.club}</Text> : null}
      </View>
    </TouchableOpacity>
  );
}

const cardWidth = '48%';

const styles = StyleSheet.create({
  card: {
    width: cardWidth,
    backgroundColor: '#FFF9F0',
    borderLeftWidth: 6,
    borderLeftColor: '#FFD100',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    // layout vertical: topRow then body
    flexDirection: 'column',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 2,
  },
  topRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  leftSpace: {
    width: 40,
    height: 40,
  },
  numBoxInline: {
    backgroundColor: '#0033A0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  numText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 12,
  },
  body: {
    width: '100%',
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111',
    marginBottom: 4,
  },
  position: {
    fontSize: 11,
    color: '#0033A0',
    fontWeight: '700',
  },
  categoria: {
    fontSize: 7,
    color: '#515151',
    fontWeight: '700',
  },

  club: {
    fontSize: 11,
    color: '#0033A0',
    fontWeight: '700',
  },
  foto: {
  width: 40,
  height: 40,
  borderRadius: 20,
  },
});
