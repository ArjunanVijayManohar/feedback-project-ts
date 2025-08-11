export interface IFeedback {
    id: number | string
    rating: number | null
    text: string
}

export interface AddFeedback {
    rating: number | null
    text: string
}

