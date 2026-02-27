export interface StackType {
    id: number,
    name: string,
    description: string,
    createdAt: string,
    updatedAt: string,
    deletedAt: string | null,
}

export interface TeacherType {
    id: number,
    firsName: string,
    lastName: string,
    email: string,
    phone: string,
    password: string,
    stackId: string, 
    createdAt: string,
    updatedAt: string,
    deletedAt: string | null,
}