export type Mood = "positive" | "neutral" | "stressed";

const moodAffirmations: Record<Mood, string[]> = {
  positive: [
    "Сегодня твой ум ясен, а сердце открыто. Сохрани это состояние лёгкости весь день.",
    "Ты излучаешь спокойствие и уверенность. Пусть каждая задача даётся мягко и в своём темпе.",
  ],
  neutral: [
    "Сделай мягкий вдох и выдох. Сегодня можно идти маленькими шагами и всё равно двигаться вперёд.",
    "Наблюдай за своими мыслями как за облаками. Им не нужно верить — просто позволь им проплывать мимо.",
  ],
  stressed: [
    "Остановись на мгновение. С каждым выдохом отпускай по одному ожиданию, которое больше тебе не служит.",
    "Твоё тело знает, как расслабляться. Доверься дыханию и позволь напряжению тихо растаять.",
  ],
};

export async function generateAffirmation(mood: Mood): Promise<string> {
  // Здесь в реальном приложении можно вызывать LLM
  // через fetch к бэкенду или напрямую к провайдеру.
  // Сейчас это реалистичный мок с небольшой задержкой.
  await new Promise((resolve) => setTimeout(resolve, 600));

  const variants = moodAffirmations[mood];
  const index = Math.floor(Math.random() * variants.length);
  return variants[index];
}

