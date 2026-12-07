import { useState, type FormEvent } from "react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

type Profile = { name: string; email: string }

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

function App() {
  const [profile, setProfile] = useState<Profile>({
    name: "Карина Опанасюк",
    email: "karyna.opanasiuk@example.com",
  })
  const [draft, setDraft] = useState<Profile>(profile)
  const [saved, setSaved] = useState(false)

  const isChanged =
    draft.name.trim() !== profile.name || draft.email.trim() !== profile.email

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = { name: draft.name.trim(), email: draft.email.trim() }
    setProfile(next)
    setDraft(next)
    setSaved(true)
  }

  function update(field: keyof Profile, value: string) {
    setDraft((current) => ({ ...current, [field]: value }))
    setSaved(false)
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="flex items-center gap-4">
          <Avatar className="size-16">
            <AvatarFallback className="text-xl font-medium">
              {getInitials(profile.name) || "?"}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <CardTitle className="truncate text-xl">{profile.name}</CardTitle>
            <CardDescription className="truncate">{profile.email}</CardDescription>
          </div>
        </CardHeader>

        <Separator />

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="name">Ім’я</Label>
              <Input
                id="name"
                name="name"
                autoComplete="name"
                required
                value={draft.name}
                onChange={(event) => update("name", event.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Пошта</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={draft.email}
                onChange={(event) => update("email", event.target.value)}
              />
            </div>
          </CardContent>

          <CardFooter className="flex items-center justify-between gap-4 border-t py-4">
            <p className="text-sm text-muted-foreground" aria-live="polite">
              {saved ? "Зміни збережено" : ""}
            </p>
            <Button type="submit" disabled={!isChanged}>
              Зберегти
            </Button>
          </CardFooter>
        </form>
      </Card>
    </main>
  )
}

export default App
