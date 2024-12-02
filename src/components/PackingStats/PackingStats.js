import {StyleSheet, Text, View} from 'react-native';
import React from 'react';

export default function PackingStats({currentStep}) {
  const steps = [
    {key: 1, label: 'Pilih PL'},
    {key: 2, label: 'Konfirmasi Item'},
    {key: 3, label: 'Konsolidasi'},
    {key: 4, label: 'Proses Packing'},
    {key: 5, label: 'Preview'},
  ];
  return (
    <View style={styles.container}>
      {steps.map((step, index) => (
        <View key={step.key} style={{alignItems: 'center', flex: 1}}>
          <View
            style={[
              styles.circle,
              index + 1 <= currentStep
                ? styles.circleActive
                : styles.circleInactive,
              index + 1 === currentStep
                ? styles.circleActive
                : index + 1 < currentStep
                ? styles.circleCompleted
                : styles.circleInactive,
            ]}
            key={step.key}
          />
          {/* Add a line between circles if it's not the last step */}
          {index < steps.length - 1 && (
            <View
              style={[
                styles.line,
                index + 1 < currentStep
                  ? {backgroundColor: '#1CC70D'}
                  : {backgroundColor: '#E0E0E0'},
              ]}
            />
          )}

          <Text
            style={[
              styles.text,
              index + 1 <= currentStep ? {color: 'black'} : {color: '#B1B1B1'},
            ]}>
            {`(${step.key})`}
          </Text>
          <Text
            // numberOfLines={1}
            style={[
              styles.text,
              index + 1 <= currentStep ? {color: 'black'} : {color: '#B1B1B1'},
            ]}>
            {step.label}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 10,
    fontWeight: '400',
    fontFamily: 'Roboto',
    color: '#000000',
    textAlign: 'center',
  },
  container: {
    flexDirection: 'row',
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circle: {
    width: 20,
    height: 20,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 7,
  },
  circleActive: {
    backgroundColor: '#EAFD0D', // Active step color (e.g., yellow)
    borderColor: '#E3F13D',
  },
  circleInactive: {
    backgroundColor: '#E0E0E0', // Inactive step color (e.g., light gray)
    borderColor: '#E0E0E0',
  },
  circleCompleted: {
    backgroundColor: '#1CC70D', // Completed step color (e.g., yellow)
    borderColor: '#E3F13D',
  },
  line: {
    height: 2,
    width: 45,
    backgroundColor: '#E0E0E0', // Default line color
    position: 'absolute', // Make lines overlap with circles
    top: 10, // Position the line slightly above the circles
    right: -22, // Position the line slightly to the right of the circles
  },
  lineActive: {
    backgroundColor: '#E0E0E0',
  },
  lineInactive: {
    backgroundColor: '#E0E0E0',
  },
  textActive: {
    color: '#FFFFFF', // Active text color (e.g., white)
    fontWeight: 'bold',
  },
  textInactive: {
    color: '#E0E0E0', // Inactive text color (e.g., light gray)
  },
});
