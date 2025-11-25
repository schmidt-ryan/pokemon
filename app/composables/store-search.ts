
export const keepSearchQuery = () => {
    return useState<string>('keepsearchquery', () => '');
}