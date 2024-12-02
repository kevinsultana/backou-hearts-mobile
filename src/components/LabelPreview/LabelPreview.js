import {FlatList, StyleSheet, Text, View} from 'react-native';
import React from 'react';

export default function LabelPreview({data}) {
  const renderItem = ({item}) => {
    return (
      <View>
        <Text>{item.PackingListDocNo}</Text>
      </View>
    );
  };
  return <FlatList data={data} renderItem={renderItem} />;
}

const styles = StyleSheet.create({});
