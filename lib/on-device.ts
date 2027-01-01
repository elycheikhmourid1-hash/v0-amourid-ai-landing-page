type LanguageModelLike = {
  availability: (options?: unknown) => Promise<string>
  create: (options?: unknown) => Promise<{
    prompt: (input: unknown) => Promise<string>
    destroy?: () => void
  }>
}

function model(): LanguageModelLike | null {
  const candidate = (globalThis as { LanguageModel?: LanguageModelLike }).LanguageModel
  return candidate ?? null
}

export async function onDeviceAvailable(image = false) {
  const LanguageModel = model()
  if (!LanguageModel) return false
  try {
    const availability = await LanguageModel.availability(
      image
        ? { expectedInputs: [{ type: "text", languages: ["en"] }, { type: "image" }] }
        : { expectedInputs: [{ type: "text", languages: ["en", "fr"] }] },
    )
    return availability === "available" || availability === "downloadable" || availability === "downloading"
  } catch {
    return false
  }
}

export async function promptOnDevice(text: string, image?: Blob) {
  const LanguageModel = model()
  if (!LanguageModel) return null
  const availability = await LanguageModel.availability(
    image
      ? { expectedInputs: [{ type: "text", languages: ["en"] }, { type: "image" }] }
      : undefined,
  )
  if (availability === "unavailable") return null
  const session = await LanguageModel.create(
    image
      ? {
          expectedInputs: [{ type: "text", languages: ["en"] }, { type: "image" }],
          expectedOutputs: [{ type: "text", languages: ["en"] }],
        }
      : {
          expectedInputs: [{ type: "text", languages: ["en", "fr"] }],
          expectedOutputs: [{ type: "text", languages: ["en"] }],
        },
  )
  try {
    const result = image
      ? await session.prompt([
          { role: "user", content: [{ type: "text", value: text }, { type: "image", value: image }] },
        ])
      : await session.prompt(text)
    return result
  } finally {
    session.destroy?.()
  }
}
