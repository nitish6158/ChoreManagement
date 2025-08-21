import {verticalScale} from './DimensionConstant';

export const Colors = {
  primary: '#3E3E3E',
  secondary: '#F2F2F2',
  tertiary: '#F8F8F8',
  black: '#000000',
  white: '#FFFFFF',
  grey: '#A9A9A9',
  lightGrey: '#D3D3D3',
  darkGrey: '#696969',
  red: '#FF0000',
  green: '#008000',
  blue: '#0000FF',
  darkBlue: '#00008B',
  yellow: '#FFFF00',
  orange: '#FFA500',
  purple: '#800080',
  pink: '#FFC0CB',
  brown: '#A52A2A',
  transparent: 'transparent',
  fontColor: '#2A2A37',
  lightblue: '#0099FF',
  extralightblue: '#CEEBFF',
  whitegrey: '#F1F1F1',
  borderColor: '#C6D3E7',
  backGround: '#EDF8FF',
  greenlight: '#2BBB4B',
  MyApntmntTextColor: '#9E9E9F',
};

export const Fonts = {
  Bold: 'Quicksand-Bold',
  Medium: 'Quicksand-Medium',
  Regular: 'Quicksand-Regular',
  Light: 'Quicksand-Light',
  SemiBold: 'Quicksand-SemiBold',
};
export const backarrowStyle = {
  width: verticalScale(40),
  height: verticalScale(40),
};
export const cleanHtml = (html: string) => {
  return html
    .replace(/<p>/g, '') // Remove opening <p> tags
    .replace(/<\/p>/g, '\n') // Replace closing </p> with a new line
    .replace(/<br\s*\/?>/g, '\n') // Replace <br> with a new line
    .replace(/\n\s*\n/g, '\n'); // Remove extra new lines
};
