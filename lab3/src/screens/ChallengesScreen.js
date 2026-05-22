import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { useGame } from '../context/GameContext';

export default function ChallengesScreen() {
    const { challenges } = useGame();

    const renderItem = ({ item }) => (
        <View className={`mb-3 border-l-8 p-4 ${item.completed ? 'border-lime-300 bg-lime-950' : 'border-fuchsia-500 bg-zinc-900'}`}>
            <View className="flex-row items-start justify-between">
                <View className="mr-4 flex-1">
                    <Text className={`text-lg font-black ${item.completed ? 'text-lime-200' : 'text-white'}`}>
                        {item.title}
                    </Text>
                    <Text className="mt-2 text-zinc-400">Прогрес: {item.current} / {item.goal}</Text>
                </View>
                <Text className={`text-sm font-black uppercase ${item.completed ? 'text-lime-300' : 'text-fuchsia-300'}`}>
                    {item.completed ? 'done' : 'todo'}
                </Text>
            </View>

            <View className="mt-4 h-2 bg-zinc-800">
                <View
                    className={`h-2 ${item.completed ? 'bg-lime-300' : 'bg-fuchsia-500'}`}
                    style={{ width: `${Math.min(100, (item.current / item.goal) * 100)}%` }}
                />
            </View>
        </View>
    );

    return (
        <View className="flex-1 bg-zinc-950 px-4 pt-8">
            <Text className="text-sm font-semibold uppercase text-cyan-300">Список цілей</Text>
            <Text className="mb-5 mt-1 text-4xl font-black text-white">Challenges</Text>
            <FlatList
                data={challenges}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}
