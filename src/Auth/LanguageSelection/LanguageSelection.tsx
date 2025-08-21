import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
    View,
    TextInput,
    Text,
    ImageBackground,
    TouchableOpacity,
    Image,
    I18nManager,
    BackHandler,
} from 'react-native';

import { IMAGES } from '../../assets';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

import LanguageStyle from './LanguageSelectionStyle';
import AppButton from '../../Component/CustomButton';
import { verticalScale } from '../../utils/DimensionConstant';
import RNRestart from 'react-native-restart';
import LanguageSelected from '../../utils/LanguageSelected';
import { useFocusEffect } from '@react-navigation/core';
import { useLanguage } from '../../Component/LanguageContext';
const Language = (props: any) => {
    const { language, setLanguage } = useLanguage();

    const languageKey =
        language as keyof typeof LanguageSelected.stayHealthyStayOnTrack;
    const styles = LanguageStyle();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [selectCode, setSelectCode] = useState<'en' | 'ar'>('en');
    const [show, setShow] = useState(false);

    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const inputs = useRef<(TextInput | null)[]>([]);
    const handleSignIn = () => {
        // Handle sign in logic here
        setShow(true);
    };
    const languages: {
        selectCode: 'en'  | 'ar';
        label: any;
        image: any;
        icon: any;
        selectedicon: any;
    }[] = [
            {
                selectCode: 'en',
                label: 'English',
                image: IMAGES.En,
                icon: IMAGES.greyArrow,
                selectedicon: IMAGES.blueArrow,
            },
           
            {
                selectCode: 'ar',
                label: 'العربية',
                image: IMAGES.Arabic,
                icon: IMAGES.greyArrow,
                selectedicon: IMAGES.blueArrow,
            },
        ];
    const setAppLanguage = async (lang: 'en' | 'fr' | 'ar') => {
        const isRTL = lang === 'ar';
        await I18nManager.forceRTL(isRTL);

        // Optional: Persist language to Zustand or AsyncStorage
       setLanguage(selectCode, true);

        // Optional: Restart app (required for RTL to fully take effect)
        if (I18nManager.isRTL !== isRTL) {
            RNRestart.Restart(); // use `react-native-restart` package
        } else {
            props.navigation.goBack();
        }
    };
    useFocusEffect(
        useCallback(() => {
            if (language === 'en' ||  language === 'ar') {
                setSelectCode(language);
            }
        }, [language]),
    );

    useEffect(() => {
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            () => true // ⛔ prevents back navigation
        );

        return () => backHandler.remove(); // ✅ cleanup on unmount
    }, []);
    return (
        <ImageBackground source={IMAGES.LanguageBackground} style={styles.mainView}>
            <View style={styles.container1}>
                <KeyboardAwareScrollView showsVerticalScrollIndicator={false}>
                    <Image
                        resizeMode="contain"
                        source={IMAGES.language}
                        style={styles.flagIcon}
                    />
                    <Text style={styles.logintext}>
                        {LanguageSelected.choosePreferredLanguage[languageKey]}
                    </Text>
                    {languages.map((languag, index) => (
                        <TouchableOpacity
                            key={index}
                            style={[
                                styles.languageField,
                                selectCode === languag.selectCode && styles.selectedField,
                            ]}
                            onPress={() => {
                                setSelectCode(languag.selectCode);
                            }}>
                            <Image source={languag.image} style={styles.languageIcon} />
                            <Text style={styles.languageText}>{languag.label}</Text>
                            <TouchableOpacity style={styles.rightIconVIew}>
                                <Image
                                    source={
                                        selectCode === languag.selectCode
                                            ? languag.selectedicon
                                            : languag.icon
                                    }
                                    resizeMode="contain"
                                    style={styles.rightIcon}
                                />
                            </TouchableOpacity>
                        </TouchableOpacity>
                    ))}

                    <AppButton
                        title={'Continue'}
                        onPress={() => {
                            // Token == null? props.navigation.navigate('Login'):
                            //  props.navigation.goBack();
                            setAppLanguage(selectCode);
                        }}
                        style={styles.button}
                    />
                </KeyboardAwareScrollView>
            </View>

        </ImageBackground>
    );
};

export default Language;
