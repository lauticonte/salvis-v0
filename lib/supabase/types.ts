export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      benefits: {
        Row: {
          id: string;
          title: string;
          description: string;
          image_url: string | null;
          category: string;
          discount_percentage: number | null;
          partner_name: string | null;
          partner_logo_url: string | null;
          terms_and_conditions: string | null;
          valid_until: string | null;
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          image_url?: string | null;
          category?: string;
          discount_percentage?: number | null;
          partner_name?: string | null;
          partner_logo_url?: string | null;
          terms_and_conditions?: string | null;
          valid_until?: string | null;
          is_active?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          image_url?: string | null;
          category?: string;
          discount_percentage?: number | null;
          partner_name?: string | null;
          partner_logo_url?: string | null;
          terms_and_conditions?: string | null;
          valid_until?: string | null;
          is_active?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      profiles: {
        Row: {
          id: string;
          email: string;
          role: "client" | "admin";
          full_name: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          role?: "client" | "admin";
          full_name?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          role?: "client" | "admin";
          full_name?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      quotes: {
        Row: {
          id: string;
          name: string;
          email: string;
          phone: string;
          insurance_type: string;
          location: string | null;
          message: string | null;
          status: "pending" | "contacted" | "completed" | "cancelled";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          phone: string;
          insurance_type: string;
          location?: string | null;
          message?: string | null;
          status?: "pending" | "contacted" | "completed" | "cancelled";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          phone?: string;
          insurance_type?: string;
          location?: string | null;
          message?: string | null;
          status?: "pending" | "contacted" | "completed" | "cancelled";
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}

export type Benefit = Database["public"]["Tables"]["benefits"]["Row"];
export type BenefitInsert = Database["public"]["Tables"]["benefits"]["Insert"];
export type BenefitUpdate = Database["public"]["Tables"]["benefits"]["Update"];
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Quote = Database["public"]["Tables"]["quotes"]["Row"];
export type QuoteInsert = Database["public"]["Tables"]["quotes"]["Insert"];
export type QuoteUpdate = Database["public"]["Tables"]["quotes"]["Update"];

