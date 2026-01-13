import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
dotenv.config();

let SUPABASE_URL = process.env.SUPABASE_URL;
let SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;


const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_SERVICE_ROLE_KEY
);
if(supabase) {
  console.log("Supabase client created successfully");
} else {
  console.error("Failed to create Supabase client");
}
export default supabase; 