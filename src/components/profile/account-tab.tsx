import { useState } from "react"
import {
  GithubRegular,
  GoogleRegular,
  LinkedinRegular,
} from "@mingcute/react/core-regular"
import { toast } from "sonner"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"

const languages = [
  { value: "uk", label: "Українська" },
  { value: "en", label: "English" },
  { value: "pl", label: "Polski" },
]

const timezones = [
  { value: "Europe/Kyiv", label: "Київ (UTC+2)" },
  { value: "Europe/Warsaw", label: "Варшава (UTC+1)" },
  { value: "Europe/London", label: "Лондон (UTC+0)" },
  { value: "America/New_York", label: "Нью-Йорк (UTC−5)" },
]

const services = [
  { id: "google", name: "Google", icon: GoogleRegular, account: "karyna.opanasiuk@example.com" },
  { id: "github", name: "GitHub", icon: GithubRegular, account: undefined },
  { id: "linkedin", name: "LinkedIn", icon: LinkedinRegular, account: undefined },
]

function SimpleSelect({
  id,
  items,
  defaultValue,
}: {
  id: string
  items: { value: string; label: string }[]
  defaultValue: string
}) {
  return (
    <Select items={items} defaultValue={defaultValue}>
      <SelectTrigger id={id} className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

export function AccountTab() {
  const [connected, setConnected] = useState<Record<string, boolean>>({
    google: true,
    github: false,
    linkedin: false,
  })

  function toggle(id: string, name: string) {
    const next = !connected[id]
    setConnected((current) => ({ ...current, [id]: next }))
    toast.success(next ? `${name} підключено` : `${name} відключено`)
  }

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Мова та регіон</CardTitle>
          <CardDescription>
            Впливає на мову інтерфейсу та час у сповіщеннях.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup className="grid gap-4 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="language">Мова інтерфейсу</FieldLabel>
              <SimpleSelect id="language" items={languages} defaultValue="uk" />
            </Field>
            <Field>
              <FieldLabel htmlFor="timezone">Часовий пояс</FieldLabel>
              <SimpleSelect id="timezone" items={timezones} defaultValue="Europe/Kyiv" />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Підключені акаунти</CardTitle>
          <CardDescription>
            Входьте швидше через сервіси, якими вже користуєтесь.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col">
          {services.map((service, index) => {
            const Icon = service.icon
            const isConnected = connected[service.id]
            return (
              <div key={service.id}>
                {index > 0 && <Separator className="my-4" />}
                <div className="flex items-center gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border">
                    <Icon size={20} />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{service.name}</span>
                      {isConnected && <Badge variant="secondary">Підключено</Badge>}
                    </div>
                    <span className="truncate text-sm text-muted-foreground">
                      {isConnected
                        ? service.account ?? "karyna.design"
                        : "Не підключено"}
                    </span>
                  </div>
                  <Button
                    variant={isConnected ? "outline" : "default"}
                    onClick={() => toggle(service.id, service.name)}
                  >
                    {isConnected ? "Відключити" : "Підключити"}
                  </Button>
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>

      <Card className="ring-destructive/30">
        <CardHeader>
          <CardTitle className="text-lg text-destructive">Видалення акаунта</CardTitle>
          <CardDescription>
            Усі ваші дані буде видалено назавжди. Цю дію не можна скасувати.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="destructive" />}>
              Видалити акаунт
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Видалити акаунт?</AlertDialogTitle>
                <AlertDialogDescription>
                  Профіль, налаштування та історію буде видалено назавжди.
                  Відновити їх буде неможливо.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Скасувати</AlertDialogCancel>
                <AlertDialogAction
                  variant="destructive"
                  onClick={() =>
                    toast("Це демо-сторінка: акаунт не видалено", {
                      description: "На справжньому сайті тут був би запит до сервера.",
                    })
                  }
                >
                  Так, видалити
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  )
}
