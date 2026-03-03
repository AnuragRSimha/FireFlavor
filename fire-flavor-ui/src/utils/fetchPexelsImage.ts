const PEXELS_API_KEY = "08TQEB7vBpmDzEIgNaRXuggRZI5q5j8SqvbRWdEup0aekIWIxBP34yts"

export async function fetchPexelsImageUrl(dishName: string): Promise<string> {
  try {
    const res = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(dishName + " food")}&per_page=1&orientation=landscape`,
      { headers: { Authorization: PEXELS_API_KEY } }
    )
    if (!res.ok) return ""
    const json = await res.json()
    return json?.photos?.[0]?.src?.large ?? ""
  } catch {
    return ""
  }
}