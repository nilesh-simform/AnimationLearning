import React, { type FC } from 'react';
import { Text, View } from 'react-native';
import KeyframeAnimation from '../Reanimated/KeyframeAnimation';
import { Strings } from '../../constants';
import { useTheme } from '../../hooks';
import ValueXY from '../Animation/AnimatedAPI/ValueXY';
import styleSheet from './HomeStyles';
import LoopSequence from '../Animation/AnimatedAPI/LoopSequence';
import Interpolation from '../Animation/AnimatedAPI/Interpolation';
import PanResponderEx from '../Animation/AnimatedAPI/PanResponder';
import AnimTypes from '../Animation/AnimatedAPI/AnimTypes';
import EasingAnimation from '../Animation/AnimatedAPI/EasingAnimation';
import NestingFunctions from '../Animation/AnimatedAPI/NestingFunctions';
import CustomAnimatedComponent from '../Animation/AnimatedAPI/CustomAnimatedComponent';
import LayoutAnimationExample from '../Animation/AnimatedAPI/LayoutAnimation';
import ReanimatedBasic from '../Reanimated/Basic';
import Methods from '../Reanimated/Methods';
import HooksExamples from '../Reanimated/Hooks';
import ScrollHandler from '../Reanimated/ScrollHandler';
import ScrollOffsetExample from '../Reanimated/ScrollOffset';
import EnterExitAnimation from '../Reanimated/EnterExitAnimation';
import ListAnimation from '../Reanimated/ListAnimation';

/**
 * The HomeScreen component with two buttons for navigation respected screen.
 * @returns {React.ReactElement} A React element.
 */
const HomeScreen: FC = (): React.ReactElement => {
  const { styles } = useTheme(styleSheet);

  return (
    <View style={styles.screenView}>
      <Text style={styles.textView}>{Strings.Home.homeScreenTitle}</Text>
      {/* <NoLibrary /> */}
      {/* <BasicAnimatedAPI /> */}
      {/* <Value /> */}
      {/* <ValueXY /> */}
      {/* <LoopSequence /> */}
      {/* <Interpolation /> */}
      {/* <PanResponderEx /> */}
      {/* <AnimTypes /> */}
      {/* <EasingAnimation /> */}
      {/* <NestingFunctions /> */}
      {/* <CustomAnimatedComponent /> */}
      {/* <LayoutAnimationExample /> */}
      {/* <ReanimatedBasic /> */}
      {/* <Methods /> */}
      {/* <HooksExamples /> */}
      {/* <ScrollHandler /> */}
      {/* <ScrollOffsetExample /> */}
      {/* <EnterExitAnimation /> */}
      {/* <ListAnimation /> */}
      <KeyframeAnimation />
    </View>
  );
};

export default HomeScreen;
