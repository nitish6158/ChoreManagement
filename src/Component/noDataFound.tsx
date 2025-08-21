import React from 'react';
import {StyleSheet, Text, View, Image} from 'react-native';
import {IMAGES} from '../assets';

import LanguageSelected from '../utils/LanguageSelected';

import {Colors, Fonts} from '../utils/Constants';

const NoDataFound = () => {
  return (
    <View style={styles.container}>
      {/* Hello World Text */}

      {/* Display an Image */}
      <Image
        source={IMAGES.datanotfound}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.text}>
       No Data Found
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontFamily: Fonts.Bold,
    marginBottom: 20,
    color: Colors.fontColor,
  },
  image: {
    width: 200,
    height: 200,
  },
});

export default NoDataFound;
