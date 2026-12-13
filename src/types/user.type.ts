export interface IUser {
    _id: string,
    name: string,
    email: string,
    password: string,
    number: string,
    createdAt?: Date,
    updatedAt?: Date
}

export interface RegisterUser {
    name: string,
    email: string,
    password: string,
    number: string
}

export interface LoginUser {
    email: string,
    password: string
}

export interface TokenPayload {
    _id: string,
    email?: string
}
