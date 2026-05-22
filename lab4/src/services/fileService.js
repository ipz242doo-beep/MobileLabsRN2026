import * as FileSystem from 'expo-file-system/legacy';
import { Platform } from 'react-native';

export const BASE_DIR = FileSystem.documentDirectory || 'web://documents/';
const isWeb = Platform.OS === 'web';
const WEB_STORAGE_KEY = 'lab4-file-system';

const readWebStorage = () => {
    if (!isWeb || typeof localStorage === 'undefined') return {};

    try {
        return JSON.parse(localStorage.getItem(WEB_STORAGE_KEY) || '{}');
    } catch (error) {
        return {};
    }
};

const writeWebStorage = (data) => {
    if (!isWeb || typeof localStorage === 'undefined') return;
    localStorage.setItem(WEB_STORAGE_KEY, JSON.stringify(data));
};

// Безпечна перевірка шляху
const sanitizePath = (path) => {
    const p = path || BASE_DIR;
    return p.endsWith('/') ? p : `${p}/`;
};

export const getStorageStats = async () => {
    try {
        if (isWeb && typeof navigator !== 'undefined' && navigator.storage?.estimate) {
            const estimate = await navigator.storage.estimate();
            const used = estimate.usage || 0;
            const total = estimate.quota || 0;
            const free = Math.max(total - used, 0);
            const formatMB = (bytes) => (bytes ? (bytes / (1024 * 1024)).toFixed(2) : '0.00') + ' MB';

            return {
                free: formatMB(free),
                total: formatMB(total),
                used: formatMB(used)
            };
        }

        const freeSpace = await FileSystem.getFreeDiskStorageAsync();
        const totalSpace = await FileSystem.getTotalDiskCapacityAsync();
        const usedSpace = totalSpace - freeSpace;

        const formatGB = (bytes) => (bytes ? (bytes / (1024 * 1024 * 1024)).toFixed(2) : '0.00') + ' GB';

        return {
            free: formatGB(freeSpace),
            total: formatGB(totalSpace),
            used: formatGB(usedSpace)
        };
    } catch (error) {
        return { free: '0 GB', total: '0 GB', used: '0 GB' };
    }
};

export const readDirectory = async (folderUri) => {
    try {
        const uri = sanitizePath(folderUri);

        if (isWeb) {
            const storage = readWebStorage();
            const children = new Map();

            Object.keys(storage).forEach((itemUri) => {
                if (!itemUri.startsWith(uri) || itemUri === uri) return;

                const relativePath = itemUri.slice(uri.length);
                const [firstPart] = relativePath.split('/');
                if (!firstPart) return;

                const childUri = `${uri}${firstPart}`;
                const isDirectory = relativePath.includes('/');
                const existing = children.get(childUri);

                if (!existing || isDirectory) {
                    children.set(childUri, {
                        name: firstPart,
                        uri: childUri,
                        isDirectory,
                        size: isDirectory ? 0 : (storage[childUri]?.content || '').length,
                        modificationTime: storage[childUri]?.modificationTime || Date.now() / 1000,
                    });
                }
            });

            return Array.from(children.values()).sort((a, b) => (a.isDirectory === b.isDirectory ? 0 : a.isDirectory ? -1 : 1));
        }

        const items = await FileSystem.readDirectoryAsync(uri);
        const itemsWithInfo = await Promise.all(
            items.map(async (itemName) => {
                const itemUri = uri + itemName;
                const info = await FileSystem.getInfoAsync(itemUri);
                return {
                    name: itemName,
                    uri: itemUri,
                    isDirectory: info.isDirectory,
                    size: info.size || 0,
                    modificationTime: info.modificationTime || Date.now() / 1000,
                };
            })
        );
        return itemsWithInfo.sort((a, b) => (a.isDirectory === b.isDirectory ? 0 : a.isDirectory ? -1 : 1));
    } catch (error) {
        return [];
    }
};

export const createFolder = async (currentUri, folderName) => {
    if (!folderName) throw new Error("Назва папки порожня");
    const cleanDir = sanitizePath(currentUri);
    const newFolderUri = `${cleanDir}${folderName.trim()}/`;

    if (isWeb) {
        const storage = readWebStorage();
        storage[newFolderUri] = {
            type: 'folder',
            content: '',
            modificationTime: Date.now() / 1000,
        };
        writeWebStorage(storage);
        return;
    }

    await FileSystem.makeDirectoryAsync(newFolderUri, { intermediates: true });
};

export const saveTextFile = async (currentUri, fileName, content) => {
    if (!fileName) throw new Error("Назва файлу порожня");

    const cleanDir = sanitizePath(currentUri);
    let fileUri;

    // Перевірка типу fileName, щоб не було помилки endsWith
    const nameStr = String(fileName);

    if (nameStr.startsWith('file://') || nameStr.startsWith('web://')) {
        fileUri = nameStr;
    } else {
        const name = nameStr.trim();
        const nameWithExt = name.toLowerCase().endsWith('.txt') ? name : `${name}.txt`;
        fileUri = `${cleanDir}${nameWithExt}`;
    }

    if (isWeb) {
        const storage = readWebStorage();
        storage[fileUri] = {
            type: 'file',
            content: content || '',
            modificationTime: Date.now() / 1000,
        };
        writeWebStorage(storage);
        return;
    }

    await FileSystem.writeAsStringAsync(fileUri, content || '', {
        encoding: FileSystem.EncodingType.UTF8
    });
};

export const readTextFile = async (fileUri) => {
    if (isWeb) {
        const storage = readWebStorage();
        return storage[fileUri]?.content || '';
    }

    return await FileSystem.readAsStringAsync(fileUri, { encoding: FileSystem.EncodingType.UTF8 });
};

export const deleteItem = async (itemUri) => {
    if (isWeb) {
        const storage = readWebStorage();
        const folderUri = sanitizePath(itemUri);

        Object.keys(storage).forEach((key) => {
            if (key === itemUri || key.startsWith(folderUri)) {
                delete storage[key];
            }
        });

        writeWebStorage(storage);
        return;
    }

    await FileSystem.deleteAsync(itemUri);
};

export const formatFileInfo = (item) => {
    if (!item) return "Немає даних";
    const date = new Date((item.modificationTime || 0) * 1000).toLocaleString('uk-UA');
    const sizeKB = item.isDirectory ? '-' : ((item.size || 0) / 1024).toFixed(2) + ' KB';
    return `Назва: ${item.name}\nТип: ${item.isDirectory ? 'Папка' : 'Файл'}\nРозмір: ${sizeKB}\nЗмінено: ${date}`;
};
