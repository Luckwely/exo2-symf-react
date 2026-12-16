export interface Article {
    id: number,
    title: string,
    description: string,
    category: {id: number, title: string, description: string} | null,
    createdAt: string
}