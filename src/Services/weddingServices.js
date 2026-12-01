import { supabase } from "../Lib/supebase";

/*
====================================
GET DATA WEDDING
====================================
*/
export async function getData() {
  const { data, error } = await supabase.from("wedding_2").select("*");
  console.log("data", data);

  if (error) {
    throw error;
  }

  return data;
}

/*
====================================
CREATE SEMUA DATA DI USER
====================================
*/

export async function CreatePesan(payload) {
  const { data, error } = await supabase
    .from("wedding_2")
    .insert([payload])
    .select();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

/*
====================================
HAPUS PESAN DI ADMIN
====================================

*/
export async function DeleteData(id) {
  const { error } = await supabase.from("wedding_2").delete().eq("id", id);

  if (error) throw error;

  return true;
}

/*
====================================
DELETE SEMUA DATA DI ADMIN
====================================
*/
export async function DeleteAllData() {
  const { error } = await supabase.from("wedding_2").delete().neq("id", 0);

  if (error) throw error;
}
