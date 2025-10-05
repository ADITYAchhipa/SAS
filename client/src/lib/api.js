export async function createMeeting(name) {
  const res = await fetch(`http://localhost:4000/api/create-meeting?user_id=${encodeURIComponent(name)}`);
  if (!res.ok) throw await res.json();
  return res.json();
}

export async function joinMeeting(name) {
  const res = await fetch(`http://localhost:4000/api/join-meeting?user_id=${encodeURIComponent(name)}`);
  if (!res.ok) throw await res.json();
  return res.json();
}
