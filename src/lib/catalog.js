import { supabase } from "./supabase.js";
import { sampleProducts, sampleClasses } from "../data/sampleData.js";

export async function fetchProducts() {
  if (!supabase) return sampleProducts;
  const { data, error } = await supabase.from("products").select("*");
  if (error) return sampleProducts;
  return data;
}

export async function fetchClasses() {
  if (!supabase) return sampleClasses;
  const { data, error } = await supabase.from("classes").select("*");
  if (error) return sampleClasses;
  return data;
}
