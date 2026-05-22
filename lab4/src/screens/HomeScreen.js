import React, { useState, useEffect } from 'react';
import {
    View, Text, FlatList, StyleSheet,
    Modal, TextInput, Alert, SafeAreaView, TouchableOpacity
} from 'react-native';
import {
    BASE_DIR, getStorageStats, readDirectory, createFolder,
    saveTextFile, readTextFile, deleteItem, formatFileInfo
} from '../services/fileService';
import FileItem from '../components/FileItem';

export default function HomeScreen() {
    const [currentPath, setCurrentPath] = useState(BASE_DIR);
    const [files, setFiles] = useState([]);
    const [stats, setStats] = useState({ free: '0', total: '0', used: '0' });

    // Стан для створення
    const [isCreateModalVisible, setCreateModalVisible] = useState(false);
    const [createType, setCreateType] = useState('');
    const [inputName, setInputName] = useState('');

    // Стан для редагування (ПЕРЕВІР, ЩО ЦЕ Є)
    const [isFileEditorVisible, setFileEditorVisible] = useState(false);
    const [currentFileUri, setCurrentFileUri] = useState('');
    const [fileContent, setFileContent] = useState('');

    useEffect(() => {
        loadData();
    }, [currentPath]);

    const loadData = async () => {
        const loadedFiles = await readDirectory(currentPath);
        const loadedStats = await getStorageStats();
        setFiles(loadedFiles);
        setStats(loadedStats);
    };

    const handleCreate = async () => {
        if (!inputName || inputName.trim() === '') {
            Alert.alert('Помилка', 'Введіть назву');
            return;
        }
        try {
            if (createType === 'folder') await createFolder(currentPath, inputName);
            else await saveTextFile(currentPath, inputName, 'Новий текст');

            setCreateModalVisible(false);
            setInputName('');
            await loadData();
        } catch (error) {
            Alert.alert('Помилка', error.message);
        }
    };

    // ВИПРАВЛЕНА КНОПКА "ВГОРУ"
    const handleNavigateOut = () => {
        if (currentPath === BASE_DIR) return;

        // Видаляємо останній слеш, відрізаємо останню папку і додаємо слеш назад
        const pathWithoutTrailingSlash = currentPath.replace(/\/$/, "");
        const lastSlashIndex = pathWithoutTrailingSlash.lastIndexOf("/");

        if (lastSlashIndex <= 6) { // "file://" частина
            setCurrentPath(BASE_DIR);
        } else {
            const newPath = pathWithoutTrailingSlash.substring(0, lastSlashIndex) + "/";
            setCurrentPath(newPath);
        }
    };

    // ФУНКЦІЯ ДЛЯ ВІДКРИТТЯ РЕДАКТОРА
    const handleOpenFile = async (item) => {
        try {
            const content = await readTextFile(item.uri);
            setFileContent(content);
            setCurrentFileUri(item.uri);
            setFileEditorVisible(true);
        } catch (e) {
            Alert.alert("Помилка", "Не вдалося прочитати файл");
        }
    };

    const handleSaveEditedFile = async () => {
        try {
            await saveTextFile(currentPath, currentFileUri, fileContent);
            setFileEditorVisible(false);
            await loadData();
            Alert.alert("Успіх", "Збережено!");
        } catch (e) {
            Alert.alert("Помилка", "Не вдалося зберегти");
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.appLabel}>LAB 4 FILE SPACE</Text>
                    <Text style={styles.ownerName}>Довгач Олександр</Text>
                    <Text style={styles.ownerEmail}>ipz242_doo@student.ztu.edu.ua</Text>
                </View>
                <View style={styles.storageBadge}>
                    <Text style={styles.storageValue}>{stats.free}</Text>
                    <Text style={styles.storageLabel}>вільно</Text>
                </View>
            </View>

            <View style={styles.statsPanel}>
                <View style={styles.statItem}>
                    <Text style={styles.statLabel}>Всього</Text>
                    <Text style={styles.statValue}>{stats.total}</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                    <Text style={styles.statLabel}>Зайнято</Text>
                    <Text style={styles.statValue}>{stats.used}</Text>
                </View>
            </View>

            <View style={styles.breadcrumb}>
                <TouchableOpacity
                    style={[styles.upButton, currentPath === BASE_DIR && styles.upButtonDisabled]}
                    onPress={handleNavigateOut}
                    disabled={currentPath === BASE_DIR}
                >
                    <Text style={[styles.upButtonText, currentPath === BASE_DIR && styles.upButtonTextDisabled]}>
                        Вгору
                    </Text>
                </TouchableOpacity>
                <View style={styles.pathBox}>
                    <Text style={styles.pathLabel}>Поточна папка</Text>
                    <Text style={styles.pathText} numberOfLines={1}>
                        {currentPath.replace(BASE_DIR, '/ Головна /')}
                    </Text>
                </View>
            </View>

            <FlatList
                contentContainerStyle={styles.listContent}
                data={files}
                keyExtractor={(item) => item.uri}
                renderItem={({ item }) => (
                    <FileItem
                        item={item}
                        onPress={() => item.isDirectory ? setCurrentPath(item.uri + '/') : handleOpenFile(item)}
                        onLongPress={() => {
                            Alert.alert("Дії", formatFileInfo(item), [
                                { text: "Видалити", onPress: async () => { await deleteItem(item.uri); loadData(); }, style: 'destructive' },
                                { text: "Скасувати", style: 'cancel' }
                            ]);
                        }}
                    />
                )}
                ListEmptyComponent={<Text style={styles.emptyText}>Папка порожня</Text>}
            />

            <View style={styles.actions}>
                <TouchableOpacity style={styles.btn} onPress={() => { setCreateType('folder'); setCreateModalVisible(true); }}>
                    <Text style={styles.btnSymbol}>+</Text>
                    <Text style={styles.btnText}>Папка</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.btn, styles.fileBtn]} onPress={() => { setCreateType('file'); setCreateModalVisible(true); }}>
                    <Text style={styles.btnSymbol}>+</Text>
                    <Text style={styles.btnText}>Файл .txt</Text>
                </TouchableOpacity>
            </View>

            {/* Модалка створення */}
            <Modal visible={isCreateModalVisible} transparent animationType="fade">
                <View style={styles.modalBg}>
                    <View style={styles.modalBox}>
                        <Text style={styles.modalTitle}>Створити {createType === 'folder' ? 'папку' : 'файл'}</Text>
                        <TextInput
                            style={styles.input}
                            value={inputName}
                            onChangeText={setInputName}
                            placeholder="Назва..."
                            placeholderTextColor="#78839a"
                            autoFocus
                        />
                        <View style={styles.modalButtons}>
                            <TouchableOpacity style={[styles.modalButton, styles.cancelButton]} onPress={() => setCreateModalVisible(false)}>
                                <Text style={styles.modalButtonText}>Скасувати</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.modalButton} onPress={handleCreate}>
                                <Text style={styles.modalButtonText}>Створити</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* МОДАЛКА РЕДАКТОРА (Додай цей блок!) */}
            <Modal visible={isFileEditorVisible} animationType="slide">
                <SafeAreaView style={styles.editorContainer}>
                    <Text style={styles.modalTitle}>Редагування файлу</Text>
                    <TextInput
                        style={styles.textArea}
                        multiline
                        value={fileContent}
                        onChangeText={setFileContent}
                        textAlignVertical="top"
                    />
                    <View style={styles.modalButtons}>
                        <TouchableOpacity style={[styles.modalButton, styles.cancelButton]} onPress={() => setFileEditorVisible(false)}>
                            <Text style={styles.modalButtonText}>Скасувати</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.modalButton} onPress={handleSaveEditedFile}>
                            <Text style={styles.modalButtonText}>Зберегти</Text>
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>
            </Modal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#101624',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 22,
        paddingBottom: 18,
        backgroundColor: '#172033',
        borderBottomWidth: 1,
        borderBottomColor: '#26334b',
    },
    appLabel: {
        color: '#8ea4c8',
        fontSize: 12,
        fontWeight: '700',
        marginBottom: 6,
    },
    ownerName: {
        color: '#f7f1df',
        fontSize: 24,
        fontWeight: '800',
    },
    ownerEmail: {
        color: '#77d7bd',
        fontSize: 13,
        marginTop: 4,
    },
    storageBadge: {
        minWidth: 90,
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 8,
        backgroundColor: '#26334b',
        alignItems: 'center',
    },
    storageValue: {
        color: '#ffd166',
        fontSize: 15,
        fontWeight: '800',
    },
    storageLabel: {
        color: '#b7c2d8',
        fontSize: 11,
        marginTop: 2,
    },
    statsPanel: {
        flexDirection: 'row',
        marginHorizontal: 16,
        marginTop: 16,
        padding: 14,
        backgroundColor: '#f7f1df',
        borderRadius: 8,
    },
    statItem: {
        flex: 1,
    },
    statDivider: {
        width: 1,
        backgroundColor: '#d8cfb9',
        marginHorizontal: 14,
    },
    statLabel: {
        color: '#6d5f48',
        fontSize: 12,
        fontWeight: '700',
        marginBottom: 4,
    },
    statValue: {
        color: '#172033',
        fontSize: 17,
        fontWeight: '800',
    },
    breadcrumb: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 14,
        paddingBottom: 10,
    },
    upButton: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
        backgroundColor: '#ef476f',
        marginRight: 12,
    },
    upButtonDisabled: {
        backgroundColor: '#2b3549',
    },
    upButtonText: {
        color: '#ffffff',
        fontWeight: '800',
    },
    upButtonTextDisabled: {
        color: '#72809a',
    },
    pathBox: {
        flex: 1,
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderLeftWidth: 3,
        borderLeftColor: '#77d7bd',
        backgroundColor: '#172033',
        borderRadius: 8,
    },
    pathLabel: {
        color: '#8ea4c8',
        fontSize: 11,
        fontWeight: '700',
        marginBottom: 2,
    },
    pathText: {
        color: '#f7f1df',
        fontSize: 14,
    },
    listContent: {
        paddingHorizontal: 16,
        paddingBottom: 10,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 50,
        color: '#8ea4c8',
        fontSize: 16,
    },
    actions: {
        flexDirection: 'row',
        gap: 12,
        padding: 16,
        backgroundColor: '#172033',
        borderTopWidth: 1,
        borderColor: '#26334b',
    },
    btn: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#77d7bd',
        paddingVertical: 14,
        borderRadius: 8,
    },
    fileBtn: {
        backgroundColor: '#ffd166',
    },
    btnSymbol: {
        color: '#101624',
        fontSize: 22,
        fontWeight: '900',
        marginRight: 8,
    },
    btnText: {
        color: '#101624',
        fontWeight: '900',
        fontSize: 15,
    },
    modalBg: {
        flex: 1,
        backgroundColor: 'rgba(16, 22, 36, 0.82)',
        justifyContent: 'center',
        padding: 20,
    },
    modalBox: {
        backgroundColor: '#172033',
        padding: 20,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#2f3c55',
    },
    modalTitle: {
        color: '#f7f1df',
        fontSize: 20,
        fontWeight: '800',
        marginBottom: 15,
        textAlign: 'center',
    },
    input: {
        color: '#f7f1df',
        borderWidth: 1,
        borderColor: '#3b4964',
        backgroundColor: '#101624',
        padding: 12,
        borderRadius: 8,
        marginBottom: 15,
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
    modalButton: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#77d7bd',
        paddingVertical: 12,
        borderRadius: 8,
    },
    cancelButton: {
        backgroundColor: '#ef476f',
    },
    modalButtonText: {
        color: '#101624',
        fontWeight: '900',
    },
    editorContainer: {
        flex: 1,
        padding: 20,
        backgroundColor: '#101624',
    },
    textArea: {
        flex: 1,
        color: '#f7f1df',
        borderWidth: 1,
        borderColor: '#3b4964',
        backgroundColor: '#172033',
        borderRadius: 8,
        padding: 12,
        marginBottom: 20,
        fontSize: 16,
    }
});
