export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            opportunities: {
                Row: {
                    id: string
                    title: string
                    description: string | null
                    location: string | null
                    date: string | null
                    duration: string | null
                    volunteers_needed: number
                    volunteers_registered: number
                    skills: string[] | null
                    image: string | null
                    status: string
                    created_at: string
                }
                Insert: {
                    id?: string
                    title: string
                    description?: string | null
                    location?: string | null
                    date?: string | null
                    duration?: string | null
                    volunteers_needed: number
                    volunteers_registered?: number
                    skills?: string[] | null
                    image?: string | null
                    status?: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    title?: string
                    description?: string | null
                    location?: string | null
                    date?: string | null
                    duration?: string | null
                    volunteers_needed?: number
                    volunteers_registered?: number
                    skills?: string[] | null
                    image?: string | null
                    status?: string
                    created_at?: string
                }
            }
            applications: {
                Row: {
                    id: string
                    opportunity_id: string | null
                    user_id: string
                    status: string
                    applied_at: string
                }
                Insert: {
                    id?: string
                    opportunity_id?: string | null
                    user_id: string
                    status?: string
                    applied_at?: string
                }
                Update: {
                    id?: string
                    opportunity_id?: string | null
                    user_id?: string
                    status?: string
                    applied_at?: string
                }
            }
        }
    }
}
