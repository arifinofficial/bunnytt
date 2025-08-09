export type Session = {
    id: number,
    status: string,
    start_time: string,
    end_time?: string | null,
    created_at: string,
    updated_at: string
}