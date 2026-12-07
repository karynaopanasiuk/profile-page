import { useState, type FormEvent } from "react"
import {
  CellphoneRegular,
  ComputerRegular,
  EyeOffRegular,
  EyeRegular,
} from "@mingcute/react/core-regular"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"

const MIN_PASSWORD = 8

function PasswordInput({
  id,
  value,
  onChange,
  autoComplete,
  invalid,
}: {
  id: string
  value: string
  onChange: (value: string) => void
  autoComplete: string
  invalid?: boolean
}) {
  const [visible, setVisible] = useState(false)
  return (
    <InputGroup>
      <InputGroupInput
        id={id}
        type={visible ? "text" : "password"}
        autoComplete={autoComplete}
        aria-invalid={invalid || undefined}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          size="icon-xs"
          aria-label={visible ? "Сховати пароль" : "Показати пароль"}
          onClick={() => setVisible((current) => !current)}
        >
          {visible ? <EyeOffRegular /> : <EyeRegular />}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}

const initialSessions = [
  { id: "mac", device: "MacBook Pro · Chrome", place: "Київ", time: "Активний зараз", current: true, icon: ComputerRegular },
  { id: "iphone", device: "iPhone 16 · Safari", place: "Київ", time: "Сьогодні о 09:14", current: false, icon: CellphoneRegular },
  { id: "windows", device: "Windows · Edge", place: "Львів", time: "3 дні тому", current: false, icon: ComputerRegular },
]

export function SecurityTab() {
  const [current, setCurrent] = useState("")
  const [next, setNext] = useState("")
  const [repeat, setRepeat] = useState("")
  const [sessions, setSessions] = useState(initialSessions)

  const tooShort = next.length > 0 && next.length < MIN_PASSWORD
  const mismatch = repeat.length > 0 && next !== repeat
  const canSubmit = current.length > 0 && next.length >= MIN_PASSWORD && next === repeat

  function handlePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!canSubmit) return
    setCurrent("")
    setNext("")
    setRepeat("")
    toast.success("Пароль змінено")
  }

  function endSession(id: string) {
    setSessions((list) => list.filter((session) => session.id !== id))
    toast("Сеанс завершено")
  }

  return (
    <div className="flex flex-col gap-4">
      <form onSubmit={handlePassword}>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Пароль</CardTitle>
            <CardDescription>
              Мінімум {MIN_PASSWORD} символів. Краще — фраза з кількох слів.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="current-password">Поточний пароль</FieldLabel>
                <PasswordInput
                  id="current-password"
                  autoComplete="current-password"
                  value={current}
                  onChange={setCurrent}
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field data-invalid={tooShort || undefined}>
                  <FieldLabel htmlFor="new-password">Новий пароль</FieldLabel>
                  <PasswordInput
                    id="new-password"
                    autoComplete="new-password"
                    value={next}
                    onChange={setNext}
                    invalid={tooShort}
                  />
                  {tooShort && (
                    <FieldError>Мінімум {MIN_PASSWORD} символів</FieldError>
                  )}
                </Field>
                <Field data-invalid={mismatch || undefined}>
                  <FieldLabel htmlFor="repeat-password">Повторіть пароль</FieldLabel>
                  <PasswordInput
                    id="repeat-password"
                    autoComplete="new-password"
                    value={repeat}
                    onChange={setRepeat}
                    invalid={mismatch}
                  />
                  {mismatch && <FieldError>Паролі не збігаються</FieldError>}
                </Field>
              </div>
            </FieldGroup>
          </CardContent>
          <CardFooter className="justify-end border-t py-4">
            <Button type="submit" disabled={!canSubmit}>
              Змінити пароль
            </Button>
          </CardFooter>
        </Card>
      </form>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Двоетапна перевірка</CardTitle>
          <CardDescription>
            Окрім пароля, під час входу знадобиться код із застосунку на телефоні.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor="two-factor">Увімкнути двоетапну перевірку</FieldLabel>
              <FieldDescription>Рекомендуємо для всіх акаунтів.</FieldDescription>
            </FieldContent>
            <Switch
              id="two-factor"
              onCheckedChange={(checked) =>
                toast(checked ? "Двоетапну перевірку увімкнено" : "Двоетапну перевірку вимкнено")
              }
            />
          </Field>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Активні сеанси</CardTitle>
          <CardDescription>
            Пристрої, на яких зараз виконано вхід у ваш акаунт.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col">
          {sessions.map((session, index) => {
            const Icon = session.icon
            return (
              <div key={session.id}>
                {index > 0 && <Separator className="my-4" />}
                <div className="flex items-center gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border">
                    <Icon size={20} />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium">{session.device}</span>
                      {session.current && <Badge>Цей пристрій</Badge>}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {session.place} · {session.time}
                    </span>
                  </div>
                  {!session.current && (
                    <Button variant="outline" onClick={() => endSession(session.id)}>
                      Завершити
                    </Button>
                  )}
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}
