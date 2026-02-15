"use server";

import { supabase } from "@/lib/supabase";

export async function generatePreview(formData: FormData) {
    const requirement = formData.get("requirement") as string;
    const featureDescription = formData.get("featureName") as string;

    if (!requirement) {
        throw new Error("Requirement is required");
    }

    const { data, error } = await supabase.from("reports").insert({
        input_text: requirement,
        feature_description: featureDescription || "",
        status: "draft",
    }).select("id").single();

    if (error) {
        console.error("Supabase Error:", error);
        return { reportId: "mock-id" };
    }

    return { reportId: data.id };
}
