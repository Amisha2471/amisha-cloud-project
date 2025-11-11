import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      products: {
        Row: {
          id: string;
          name: string;
          category: string;
          description: string | null;
          image_url: string | null;
          base_price: number;
          created_at: string;
        };
      };
      product_flavors: {
        Row: {
          id: string;
          product_id: string;
          flavor_name: string;
          price_adjustment: number;
          description: string | null;
          created_at: string;
        };
      };
      cart_items: {
        Row: {
          id: string;
          user_id: string;
          product_id: string;
          flavor_id: string;
          quantity: number;
          created_at: string;
          updated_at: string;
        };
      };
      favorites: {
        Row: {
          id: string;
          user_id: string;
          product_id: string;
          flavor_id: string;
          created_at: string;
        };
      };
      orders: {
        Row: {
          id: string;
          user_id: string;
          total_price: number;
          status: string;
          created_at: string;
          updated_at: string;
        };
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_id: string;
          flavor_id: string;
          quantity: number;
          price_at_purchase: number;
          created_at: string;
        };
      };
    };
  };
};
