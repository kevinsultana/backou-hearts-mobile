import {
  ActivityIndicator,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Globalstyle from '../../style/globalstyle';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Gap from '../Gap';

export default function ModalKonfirmasiSukses({
  visible,
  onPressVisible,
  message,
  message2,
  onPressConfirm,
  actionBtnTitle,
  actionBtnTitle2,
  title,
  onPressBackBtn,
}) {
  const [sukses, setSukses] = useState(true);

  const [time, setTime] = useState(5);

  useEffect(() => {
    let interval;

    if (sukses && time > 0) {
      interval = setInterval(() => {
        setTime(prevTime => prevTime - 1);
      }, 1000);
    } else if (time === 0) {
      clearInterval(interval);
      setSukses(false);
    }
    return () => clearInterval(interval);
  }, [sukses, time]);

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onPressVisible}>
      <Pressable style={styles.modalBackdrop} onPress={onPressVisible} />
      <View style={styles.modalContainer}>
        <View
          style={{
            backgroundColor: 'white',
            marginHorizontal: wp(10),
            borderRadius: wp(2),
          }}>
          <View
            style={{
              marginTop: wp(5),
              marginHorizontal: wp(4),
              marginBottom: wp(6),
            }}>
            <Text
              style={{
                // marginBottom: wp(6),
                marginHorizontal: wp(4),
                textAlign: 'center',
                fontSize: wp(4),
                fontWeight: '700',
                fontFamily: 'Roboto',
                color: 'black',
              }}>
              {title}
            </Text>
            <View style={{alignItems: 'center'}}>
              <View
                style={{
                  alignItems: 'center',
                  marginVertical: wp(6),
                  backgroundColor: sukses ? 'white' : '#E9FFE8',
                  width: wp(27.5),
                  height: wp(27.5),
                  borderRadius: wp(13.75),
                }}>
                {sukses ? (
                  <ActivityIndicator
                    size="large"
                    color="#1CC70D"
                    style={{marginTop: wp(8), transform: [{scale: 3}]}}
                  />
                ) : (
                  <Icon
                    name="check-circle-outline"
                    size={wp(27.5)}
                    color={'#1CC70D'}
                  />
                )}
              </View>
            </View>
            <Text
              style={{
                marginHorizontal: wp(4),
                textAlign: 'center',
                fontSize: wp(3.5),
                fontWeight: '400',
                fontFamily: 'Roboto',
                color: Globalstyle.blackColor,
              }}>
              {message}
            </Text>
            {message2 && (
              <Text
                style={{
                  marginTop: wp(3),
                  marginHorizontal: wp(4),
                  textAlign: 'center',
                  fontSize: wp(3.5),
                  fontWeight: '400',
                  fontFamily: 'Roboto',
                  color: Globalstyle.redColor,
                }}>
                {message2}
              </Text>
            )}
          </View>
          <View
            style={{
              flexDirection: 'row',
              marginHorizontal: wp(4),
              marginBottom: wp(5),
            }}>
            {message2 && (
              <TouchableOpacity
                // disabled={sukses}
                onPress={onPressBackBtn}
                style={styles.btnNo}>
                <Text
                  style={{
                    fontSize: wp(3),
                    fontWeight: '400',
                    color: Globalstyle.blackColor,
                    fontFamily: 'Roboto',
                    textAlign: 'center',
                  }}>
                  {actionBtnTitle2}
                </Text>
              </TouchableOpacity>
            )}
            <Gap width={wp(2)} />

            <TouchableOpacity
              disabled={sukses}
              onPress={onPressConfirm}
              style={sukses ? styles.btnNo : styles.btnYes}>
              <Text
                style={{
                  fontSize: wp(3),
                  fontWeight: '400',
                  color: sukses ? Globalstyle.redColor : Globalstyle.whiteColor,
                  fontFamily: 'Roboto',
                  textAlign: 'center',
                }}>
                {actionBtnTitle}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  btnYes: {
    paddingVertical: wp(3),
    borderRadius: wp(2),
    backgroundColor: Globalstyle.redColor,
    flex: 1,
  },
  btnNo: {
    flex: 1,
    borderWidth: wp(0.25),
    paddingVertical: wp(3),
    borderRadius: wp(2),
    borderColor: Globalstyle.redColor,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  modalBackdrop: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    backgroundColor: '#00000066',
  },
});
