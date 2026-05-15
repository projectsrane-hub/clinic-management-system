import { supabase } from "@/lib/supabase/client";

export async function getCurrentUser() {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  // CHECK USERS TABLE
  let { data: existingUser } =
    await supabase
      .from("users")
      .select("*")
      .eq("id", user.id)
      .single();

  // AUTO CREATE USER IF MISSING
  if (!existingUser) {
    const { data: newUser } =
      await supabase
        .from("users")
        .insert({
          id: user.id,
          email: user.email,
          role: "doctor",
        })
        .select()
        .single();

    existingUser = newUser;
  }

  return existingUser;
}