import { supabase } from "./supabaseClient";

function toMissionPayload(mission) {
  return {
    title: mission.title.trim(),
    description: mission.description?.trim() || "",
    technology: mission.technology?.trim() || "",
    difficulty: mission.difficulty,
    xp: mission.xp,
    completed: Boolean(mission.completed),
    ...(mission.is_demo === undefined ? {} : { is_demo: mission.is_demo }),
  };
}

export function fromMissionRow(row) {
  return {
    id: row.id,
    user_id: row.user_id,
    title: row.title,
    description: row.description,
    technology: row.technology,
    difficulty: row.difficulty,
    xp: row.xp,
    completed: row.completed,
    is_demo: row.is_demo,
    created_at: row.created_at,
  };
}

function validateMission(payload) {
  if (!payload.title) {
    throw new Error("Informe o título da missão.");
  }
}

// Cria a missão; o Supabase gera seu UUID e devolve o registro persistido.
export async function createMission(mission) {
  const payload = toMissionPayload(mission);
  payload.is_demo ??= false;
  validateMission(payload);

  const { data, error } = await supabase
    .from("missions")
    .insert(payload)
    .select()
    .single();

  if (error) throw error;

  return fromMissionRow(data);
}

// Atualiza os campos editáveis da missão identificada pelo UUID do banco.
export async function saveMission(mission) {
  const payload = toMissionPayload(mission);
  validateMission(payload);

  const { data, error } = await supabase
    .from("missions")
    .update(payload)
    .eq("id", mission.id)
    .select()
    .single();

  if (error) throw error;

  return fromMissionRow(data);
}

// Exclui a missão e devolve o registro que o Supabase confirmou como removido.
export async function removeMission(missionId) {
  const { data, error } = await supabase
    .from("missions")
    .delete()
    .eq("id", missionId)
    .select()
    .single();

  if (error) throw error;

  return fromMissionRow(data);
}

// Altera somente o estado de conclusão e devolve o registro atualizado.
export async function setMissionCompleted(missionId, completed) {
  const { data, error } = await supabase
    .from("missions")
    .update({ completed })
    .eq("id", missionId)
    .select()
    .single();

  if (error) throw error;

  return fromMissionRow(data);
}
