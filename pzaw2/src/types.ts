export interface Task {
    id: number, 
    name: string, 
    status: boolean
}

export type MyFilter = "all" | "active" | "inactive";