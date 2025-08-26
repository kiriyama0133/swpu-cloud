export interface LoginRequest {
    username: string
    password: string
}

export interface RigsterRequest{
    username: string
    email: string
    password: string
}

export interface RigserResponse{
    token: string
    user:{
        Username: string
        Email: string
        AvatarUrl: string
        CreateAt: string
        UpdateAt: string
    }
}

