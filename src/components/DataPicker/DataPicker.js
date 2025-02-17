import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Dropdown} from 'react-native-element-dropdown';

import Globalstyle from '../../style/globalstyle';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';

const data = [
  // {label: 'Select Status', value: ''},
  {label: 'All Status', value: ''},
  {label: 'Selesai', value: 'DLV'},
  {label: 'Menunggu Pengiriman', value: 'PRP'},
];

const DataPicker = ({onSelectStatus, resetTrigger, disable = false}) => {
  const [value, setValue] = useState(null);
  const [isFocus, setIsFocus] = useState(false);

  useEffect(() => {
    setValue(null);
  }, [resetTrigger]);

  const renderLabel = () => {
    if (value || isFocus) {
      return (
        <Text style={[styles.label, isFocus && {color: 'blue'}]}>
          Select Status
        </Text>
      );
    }
    return null;
  };

  const getSelectedStyle = () => {
    if (value === 'DLV') {
      return {
        color: Globalstyle.greenColor,
        backgroundColor: Globalstyle.greenColorBG,
      };
    } else if (value === 'PRP') {
      return {
        color: Globalstyle.blueColor,
        backgroundColor: Globalstyle.blueColorBG,
      };
    } else {
      return {
        color: 'black',
        backgroundColor: 'white',
      };
    }
  };

  return (
    <View style={styles.container}>
      {renderLabel()}
      <Dropdown
        style={[styles.dropdown, isFocus && {borderColor: 'blue'}]}
        disable={disable}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={[styles.selectedTextStyle, getSelectedStyle()]}
        // inputSearchStyle={styles.inputSearchStyle}
        // iconStyle={styles.iconStyle}
        data={data}
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? 'Select Status' : '...'}
        value={value}
        itemTextStyle={{
          fontSize: widthPercentageToDP(3),
          color: 'black',
          fontFamily: 'Roboto',
          fontWeight: '400',
        }}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={item => {
          setValue(item.value);
          setIsFocus(false);
          onSelectStatus(item.value);
        }}
      />
    </View>
  );
};

export default DataPicker;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
  },
  dropdown: {
    height: heightPercentageToDP(5),
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: heightPercentageToDP(1),
  },

  label: {
    position: 'absolute',
    backgroundColor: 'white',
    left: 10,
    top: -10,
    zIndex: 1,
    fontSize: widthPercentageToDP(3),
    paddingHorizontal: 3,
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: 'black',
  },
  placeholderStyle: {
    fontSize: widthPercentageToDP(3),
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: '#B1B1B1',
  },
  selectedTextStyle: {
    fontSize: widthPercentageToDP(3),
    fontFamily: 'Roboto',
    fontWeight: '400',
  },
  // iconStyle: {
  //   width: 20,
  //   height: 20,
  // },
  // inputSearchStyle: {
  //   height: 40,
  //   fontSize: 12,
  //   fontFamily: 'Roboto',
  //   fontWeight: '400',
  //   color: 'aqua',
  // },
});
