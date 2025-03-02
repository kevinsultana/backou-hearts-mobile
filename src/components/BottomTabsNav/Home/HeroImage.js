import {Image, StyleSheet, View} from 'react-native';
import React from 'react';

export default function HeroImage({source, height}) {
  return (
    <View style={{height: height}}>
      <Image style={styles.heroImage} source={source} />
    </View>
  );
}

const styles = StyleSheet.create({
  heroImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
    resizeMode: 'cover',
  },
});
