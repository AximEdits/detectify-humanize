export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      analysis_results: {
        Row: {
          ai_score: number
          analysis_breakdown: Json
          created_at: string
          document_id: string
          id: string
        }
        Insert: {
          ai_score: number
          analysis_breakdown: Json
          created_at?: string
          document_id: string
          id?: string
        }
        Update: {
          ai_score?: number
          analysis_breakdown?: Json
          created_at?: string
          document_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "analysis_results_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          ai_score: number | null
          character_count: number | null
          content: string
          created_at: string
          folder_id: string | null
          humanized_content: string | null
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          ai_score?: number | null
          character_count?: number | null
          content: string
          created_at?: string
          folder_id?: string | null
          humanized_content?: string | null
          id?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_score?: number | null
          character_count?: number | null
          content?: string
          created_at?: string
          folder_id?: string | null
          humanized_content?: string | null
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "documents_folder_id_fkey"
            columns: ["folder_id"]
            isOneToOne: false
            referencedRelation: "folders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      folders: {
        Row: {
          created_at: string
          id: string
          name: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      humanization_history: {
        Row: {
          created_at: string
          document_id: string
          humanization_level: string
          humanization_style: string
          humanized_content: string
          id: string
          original_content: string
        }
        Insert: {
          created_at?: string
          document_id: string
          humanization_level: string
          humanization_style: string
          humanized_content: string
          id?: string
          original_content: string
        }
        Update: {
          created_at?: string
          document_id?: string
          humanization_level?: string
          humanization_style?: string
          humanized_content?: string
          id?: string
          original_content?: string
        }
        Relationships: [
          {
            foreignKeyName: "humanization_history_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_methods: {
        Row: {
          created_at: string | null
          expiry_date: string
          id: string
          is_default: boolean | null
          last_four: string
          provider: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          expiry_date: string
          id?: string
          is_default?: boolean | null
          last_four: string
          provider: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          expiry_date?: string
          id?: string
          is_default?: boolean | null
          last_four?: string
          provider?: string
          user_id?: string
        }
        Relationships: []
      }
      subscription_history: {
        Row: {
          change_date: string | null
          id: string
          new_tier: string
          previous_tier: string | null
          user_id: string
        }
        Insert: {
          change_date?: string | null
          id?: string
          new_tier: string
          previous_tier?: string | null
          user_id: string
        }
        Update: {
          change_date?: string | null
          id?: string
          new_tier?: string
          previous_tier?: string | null
          user_id?: string
        }
        Relationships: []
      }
      subscription_limits: {
        Row: {
          created_at: string | null
          description: string
          features: Json
          id: string
          is_recommended: boolean | null
          max_characters_per_document: number | null
          max_documents: number | null
          price_monthly: number
          tier: string
        }
        Insert: {
          created_at?: string | null
          description: string
          features: Json
          id?: string
          is_recommended?: boolean | null
          max_characters_per_document?: number | null
          max_documents?: number | null
          price_monthly: number
          tier: string
        }
        Update: {
          created_at?: string | null
          description?: string
          features?: Json
          id?: string
          is_recommended?: boolean | null
          max_characters_per_document?: number | null
          max_documents?: number | null
          price_monthly?: number
          tier?: string
        }
        Relationships: []
      }
      user_activity: {
        Row: {
          activity_data: Json | null
          activity_type: string
          created_at: string | null
          id: string
          user_id: string
        }
        Insert: {
          activity_data?: Json | null
          activity_type: string
          created_at?: string | null
          id?: string
          user_id: string
        }
        Update: {
          activity_data?: Json | null
          activity_type?: string
          created_at?: string | null
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      users: {
        Row: {
          api_key: string
          created_at: string
          full_name: string | null
          id: string
          subscription_tier: string
          usage_count: number
        }
        Insert: {
          api_key?: string
          created_at?: string
          full_name?: string | null
          id: string
          subscription_tier?: string
          usage_count?: number
        }
        Update: {
          api_key?: string
          created_at?: string
          full_name?: string | null
          id?: string
          subscription_tier?: string
          usage_count?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof PublicSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof PublicSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof PublicSchema["CompositeTypes"]
    ? PublicSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never
