"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function createJournalEntry(formData: FormData) {
  const session = await auth()
  if (!session || session.user.role !== "ADMIN") throw new Error("Unauthorized")

  const user = await prisma.user.upsert({
    where: { email: session.user.email! },
    update: {},
    create: {
      email: session.user.email!,
      name: session.user.name ?? null,
      image: session.user.image ?? null,
      role: "ADMIN",
    },
  })

  await prisma.journalEntry.create({
    data: {
      asset:       formData.get("asset") as string,
      market:      formData.get("market") as any,
      direction:   formData.get("direction") as any,
      entryPrice:  parseFloat(formData.get("entryPrice") as string),
      exitPrice:   formData.get("exitPrice")   ? parseFloat(formData.get("exitPrice") as string)   : null,
      stopLoss:    formData.get("stopLoss")    ? parseFloat(formData.get("stopLoss") as string)    : null,
      takeProfit:  formData.get("takeProfit")  ? parseFloat(formData.get("takeProfit") as string)  : null,
      result:      formData.get("result") as any,
      reasoning:   (formData.get("reasoning") as string)  || null,
      mistakes:    (formData.get("mistakes") as string)   || null,
      lessons:     (formData.get("lessons") as string)    || null,
      psychology:  (formData.get("psychology") as string) || null,
      setup:       (formData.get("setup") as string)      || null,
      visibility:  formData.get("visibility") as any,
      openedAt:    new Date(formData.get("openedAt") as string),
      authorId:    user.id,
    },
  })

  revalidatePath("/admin/journal")
  revalidatePath("/journal")
  redirect("/admin/journal")
}

export async function updateJournalEntry(formData: FormData) {
  const session = await auth()
  if (!session || session.user.role !== "ADMIN") throw new Error("Unauthorized")

  const id = formData.get("id") as string

  await prisma.journalEntry.update({
    where: { id },
    data: {
      asset:       formData.get("asset") as string,
      market:      formData.get("market") as any,
      direction:   formData.get("direction") as any,
      entryPrice:  parseFloat(formData.get("entryPrice") as string),
      exitPrice:   formData.get("exitPrice")   ? parseFloat(formData.get("exitPrice") as string)   : null,
      stopLoss:    formData.get("stopLoss")    ? parseFloat(formData.get("stopLoss") as string)    : null,
      takeProfit:  formData.get("takeProfit")  ? parseFloat(formData.get("takeProfit") as string)  : null,
      result:      formData.get("result") as any,
      reasoning:   (formData.get("reasoning") as string)  || null,
      mistakes:    (formData.get("mistakes") as string)   || null,
      lessons:     (formData.get("lessons") as string)    || null,
      psychology:  (formData.get("psychology") as string) || null,
      setup:       (formData.get("setup") as string)      || null,
      visibility:  formData.get("visibility") as any,
      openedAt:    new Date(formData.get("openedAt") as string),
    },
  })

  revalidatePath("/admin/journal")
  revalidatePath("/journal")
  redirect("/admin/journal")
}

export async function deleteJournalEntry(formData: FormData) {
  const session = await auth()
  if (!session || session.user.role !== "ADMIN") throw new Error("Unauthorized")

  const id = formData.get("id") as string

  await prisma.journalEntry.update({
    where: { id },
    data: { deletedAt: new Date() },
  })

  revalidatePath("/admin/journal")
  revalidatePath("/journal")
  redirect("/admin/journal")
}