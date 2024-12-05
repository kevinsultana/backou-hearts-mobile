import {StyleSheet, Text, TextInput, View} from 'react-native';
import React, {useState, useRef} from 'react';
import Globalstyle from '../../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function VerificationInput({}) {
  const [inputs, setInputs] = useState(Array(4).fill(''));
  const inputRefs = useRef(Array(4).fill(null));

  const pin = inputs.join('');
  const handleChange = (index, value) => {
    const newInputs = [...inputs];
    newInputs[index] = value;
    setInputs(newInputs);

    // Automatically move to the next input if the current input is filled
    if (value.length === 1 && index < 3) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyPress = (index, event) => {
    if (event.key === 'Backspace' && event.target.value === '') {
      if (index > 0) {
        inputRefs.current[index - 1].focus();
      }
    }
  };
  return (
    <View style={styles.inputs}>
      {inputs.map((input, index) => (
        <TextInput
          key={index}
          style={styles.input}
          ref={el => (inputRefs.current[index] = el)}
          maxLength={1}
          value={input}
          onChangeText={value => handleChange(index, value)}
          onKeyPress={event => handleKeyPress(index, event)}
          keyboardType="numeric"
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  inputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
  },
  input: {
    width: wp(11),
    height: wp(13.75),
    borderWidth: wp(0.25),
    borderColor: '#ccc',
    borderRadius: wp(1),
    textAlign: 'center',
    fontSize: wp(5),
    fontWeight: '400',
    fontFamily: 'Roboto',
    color: Globalstyle.redColor,
  },
});
