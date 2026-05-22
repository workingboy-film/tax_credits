import { supabase } from "./supabase";

export type WorkingBoyInputPayload = Record<string, unknown>;

export async function saveWorkingBoyInput(payload: WorkingBoyInputPayload): Promise<void> {
  if (!supabase) {
    throw new Error("Supabase is not configured for Working Boy submissions.");
  }

  const { error } = await supabase
    .from("deal_shares")
    .insert({
      project_title: "Working Boy",
      deal_data: {
        project: "Working Boy",
        source: "workingboy-film/tax_credits",
        type: "working_boy_input_submission",
        payload,
      },
      // Keeps raw form inputs out of public shared-deal reads while still allowing anon inserts.
      is_active: false,
    });

  if (error) {
    throw error;
  }
}
