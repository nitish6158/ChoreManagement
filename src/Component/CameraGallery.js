import React from 'react';
import {
  View,
  Dimensions,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import { fontScale } from '../utils/DimensionConstant';
import { Colors, Fonts } from '../utils/Constants';

const screenWidth = Math.round(Dimensions.get('window').width);

const Cameragallery = props => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={props.mediamodal}
      onRequestClose={() => {}}>
      <View style={styles.cameraAlignment}>
        <View style={styles.cameraButton}>
          <View style={styles.cameraWH}>
            <TouchableOpacity
              style={styles.cameraOnPress}
              activeOpacity={0.9}
              onPress={() => {
                props.Camerapopen();
              }}>
              <View style={styles.cameraCss}>
                <Text style={styles.cameraText}>Camera</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.galleryButton}
              onPress={() => {
                props.Galleryopen();
              }}>
              <View style={styles.galleryCss}>
                <Text style={styles.galleryText}>Gallery</Text>
              </View>
            </TouchableOpacity>
          </View>
          <View style={styles.cancelButton}>
            <TouchableOpacity
              onPress={() => {
                props.Canclemedia();
              }}
              style={styles.cancelCss}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};
export default Cameragallery;
const styles = StyleSheet.create({
  cameraAlignment: {
    flex: 1,
    backgroundColor: '#00000030',
    alignItems: 'center',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 20,
    width: "90%",
    backgroundColor: Colors.white,
    borderRadius: 30,
    paddingVertical: (screenWidth * 3.5) / 100,
  },
  cameraWH: {
    alignSelf: 'center',
    width: '100%',
  },
  cameraOnPress: {
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    // borderBottomWidth: 0.5,
  },
  cameraCss: {
    width: '94%',
    backgroundColor: Colors.lightblue,
    borderRadius: 30,
    paddingVertical: (screenWidth * 3.5) / 100,
  },
  cameraText: {
    fontFamily: Fonts.SemiBold,
    textAlign: 'center',
    fontSize:fontScale(18),
    color: Colors.white,
  },
  galleryButton: {
    width: '100%',
    alignSelf: 'center',
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
    // borderBottomWidth: 0.5,
  },
  galleryCss: {
    width: '94%',
    backgroundColor: Colors.lightblue,
    borderRadius: 30,
    paddingVertical: (screenWidth * 3.5) / 100,
  },
  galleryText: {
    fontFamily: Fonts.SemiBold,
    textAlign: 'center',
    fontSize: fontScale(18),
    color: Colors.white,
  },
  cancelButton: {
    width: '100%',
    alignSelf: 'center',
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelCss: {
    width: '94%',
    backgroundColor: Colors.lightblue,
    borderRadius: 30,
    paddingVertical: (screenWidth * 3.5) / 100,
  },
  cancelText: {
    fontFamily: Fonts.Bold,
    fontSize: fontScale(18),
    color: '#ffffff',
    textAlign: 'center',
  },
});
