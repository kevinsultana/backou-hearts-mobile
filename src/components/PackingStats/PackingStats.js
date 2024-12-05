import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Globalstyle from '../../style/globalstyle';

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
                  ? {backgroundColor: Globalstyle.greenColor}
                  : {backgroundColor: Globalstyle.dotBubbleBG},
              ]}
            />
          )}

          <Text
            style={[
              styles.text,
              index + 1 <= currentStep
                ? {color: Globalstyle.blackColor}
                : {color: Globalstyle.placeholderTextColor},
            ]}>
            {`(${step.key})`}
          </Text>
          <Text
            // numberOfLines={1}
            style={[
              styles.text,
              index + 1 <= currentStep
                ? {color: Globalstyle.blackColor, fontWeight: '600'}
                : {color: Globalstyle.placeholderTextColor},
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
    fontSize: wp(2.5),
    fontWeight: '400',
    fontFamily: 'Roboto',
    textAlign: 'center',
  },
  container: {
    flexDirection: 'row',
  },
  circle: {
    width: wp(5),
    height: wp(5),
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 7,
  },
  circleActive: {
    backgroundColor: Globalstyle.dotBubbleActive,
    borderColor: Globalstyle.dotBubbleActive,
  },
  circleInactive: {
    backgroundColor: Globalstyle.dotBubbleBG,
    borderColor: Globalstyle.dotBubbleBG,
  },
  circleCompleted: {
    backgroundColor: Globalstyle.dotBubbleCompleted,
    borderColor: Globalstyle.dotBubbleCompleted,
  },
  line: {
    height: 2,
    width: wp(11),
    backgroundColor: Globalstyle.dotBubbleBG,
    position: 'absolute',
    top: wp(2.5),
    right: wp(-5.5),
  },
});
