export const NEWS_DATA = Array.from({ length: 20 }, (_, index) => ({
    id: index.toString(),
    title: `Новина №${index + 1}`,
    description: `Це детальний опис новини номер ${index + 1}. Тут багато цікавого тексту.`,
    image: `https://picsum.photos/id/${index + 10}/200/300`,
}));