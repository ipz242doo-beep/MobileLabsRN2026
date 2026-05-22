import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useSharedValue, useAnimatedStyle } from 'react-native-reanimated';
import { useGame } from '../context/GameContext';

export default function HomeScreen({ navigation }) {
    const { score, setScore, updateProgress } = useGame();

    const scale = useSharedValue(1);
    const savedScale = useSharedValue(1);
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);

    const tap = Gesture.Tap().onStart(() => {
        setScore(s => s + 1);
        updateProgress('tap');
    });

    const doubleTap = Gesture.Tap().numberOfTaps(2).onStart(() => {
        setScore(s => s + 5);
        updateProgress('doubleTap');
    });

    const tripleTap = Gesture.Tap().numberOfTaps(3).onStart(() => {
        updateProgress('custom');
    });

    const pan = Gesture.Pan().onUpdate((e) => {
        translateX.value = e.translationX;
        translateY.value = e.translationY;
    }).onEnd(() => {
        updateProgress('drag');
    });

    const pinch = Gesture.Pinch()
        .onUpdate((e) => {
            scale.value = savedScale.value * e.scale;
        })
        .onEnd(() => {
            savedScale.value = scale.value;
            updateProgress('pinch');
        });

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: translateX.value },
            { translateY: translateY.value },
            { rotate: '45deg' },
            { scale: scale.value },
        ],
    }));

    const longPress = Gesture.LongPress().minDuration(3000).onStart(() => {
        setScore(s => s + 50);
        updateProgress('longPress');
    });

    const flingRight = Gesture.Fling().direction(1).onStart(() => {
        updateProgress('swipeRight');
    });

    const flingLeft = Gesture.Fling().direction(2).onStart(() => {
        updateProgress('swipeLeft');
    });

    const taps = Gesture.Exclusive(tripleTap, doubleTap, tap);

    const composed = Gesture.Race(
        pan,
        pinch,
        longPress,
        flingRight,
        flingLeft,
        taps
    );

    return (
        <View className="flex-1 bg-zinc-950 px-6 py-10">
            <View className="mb-8">
                <Text className="text-sm font-semibold uppercase text-lime-300">Gesture Lab</Text>
                <Text className="mt-2 text-4xl font-black text-white">Click Reactor</Text>
                <Text className="mt-2 text-base text-zinc-400">
                    Тапай, тягни, свайпай і збирай прогрес жестами.
                </Text>
            </View>

            <View className="flex-row items-end justify-between border-y border-zinc-800 py-5">
                <View>
                    <Text className="text-zinc-500">Рахунок</Text>
                    <Text className="text-7xl font-black text-lime-300">{score}</Text>
                </View>
                <View className="items-end">
                    <Text className="text-zinc-500">режим</Text>
                    <Text className="text-lg font-bold text-cyan-300">multi-touch</Text>
                </View>
            </View>

            <View className="flex-1 items-center justify-center">
                <GestureDetector gesture={composed}>
                    <Animated.View
                        style={animatedStyle}
                        className="h-52 w-52 items-center justify-center border-4 border-lime-300 bg-fuchsia-600 shadow-2xl"
                    >
                        <Text className="-rotate-45 text-center text-xl font-black uppercase text-white">
                            Грай
                        </Text>
                    </Animated.View>
                </GestureDetector>
            </View>

            <View className="gap-3">
                <TouchableOpacity
                    onPress={() => navigation.navigate('Challenges')}
                    className="border border-cyan-300 bg-cyan-300 px-5 py-4"
                >
                    <Text className="text-center text-base font-black uppercase text-zinc-950">
                        Відкрити завдання
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => navigation.navigate('Settings')}
                    className="border border-fuchsia-400 px-5 py-4"
                >
                    <Text className="text-center text-base font-black uppercase text-fuchsia-300">
                        Налаштування
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
