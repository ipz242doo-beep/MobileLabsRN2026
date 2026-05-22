import React from 'react';
import { View, Text, Switch } from 'react-native';
import { useColorScheme } from 'nativewind';

export default function SettingsScreen() {
    const { colorScheme, toggleColorScheme } = useColorScheme();

    return (
        <View className="flex-1 bg-zinc-950 p-6">
            <Text className="mt-8 text-sm font-semibold uppercase text-fuchsia-300">
                Control panel
            </Text>
            <Text className="mt-2 text-4xl font-black text-white">Налаштування</Text>

            <View className="mt-8 flex-row items-center justify-between border border-zinc-800 bg-zinc-900 p-5">
                <View>
                    <Text className="text-lg font-black text-white">Темна тема</Text>
                    <Text className="mt-1 text-zinc-500">Перемикач інтерфейсу</Text>
                </View>
                <Switch
                    value={colorScheme === 'dark'}
                    onValueChange={toggleColorScheme}
                    trackColor={{ false: "#3f3f46", true: "#bef264" }}
                    thumbColor={colorScheme === 'dark' ? "#22d3ee" : "#f0abfc"}
                />
            </View>

            <View className="mt-auto border-t border-zinc-800 pt-6">
                <Text className="text-zinc-500">Лабораторна робота №3</Text>
                <Text className="mt-2 text-2xl font-black text-lime-300">
                    Виконав: Довгач Олександр ІПЗ-24-2
                </Text>
                <Text className="mt-2 text-cyan-300">ipz242_doo@student.ztu.edu.ua</Text>
            </View>
        </View>
    );
}
