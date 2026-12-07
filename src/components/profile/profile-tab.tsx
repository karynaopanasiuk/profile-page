import { useRef, useState, type ChangeEvent, type FormEvent } from "react"
import { format } from "date-fns"
import { uk as ukDateFns } from "date-fns/locale"
import { uk } from "react-day-picker/locale"
import {
  Calendar2Regular,
  Delete2Regular,
  MailRegular,
  MapPinRegular,
  PhoneRegular,
  Upload2Regular,
} from "@mingcute/react/core-regular"
import { toast } from "sonner"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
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
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { getFullName, getInitials, roles, type Profile } from "./types"

const BIO_LIMIT = 160
const AVATAR_LIMIT_MB = 2

type ProfileTabProps = {
  profile: Profile
  onSave: (profile: Profile) => void
}

export function ProfileTab({ profile, onSave }: ProfileTabProps) {
  const [draft, setDraft] = useState<Profile>(profile)
  const [birthdayOpen, setBirthdayOpen] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  function update<K extends keyof Profile>(field: K, value: Profile[K]) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (!file) return
    if (file.size > AVATAR_LIMIT_MB * 1024 * 1024) {
      toast.error(`Фото завелике. Максимум ${AVATAR_LIMIT_MB} МБ.`)
      return
    }
    update("avatarUrl", URL.createObjectURL(file))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next: Profile = {
      ...draft,
      firstName: draft.firstName.trim(),
      lastName: draft.lastName.trim(),
      email: draft.email.trim(),
    }
    setDraft(next)
    onSave(next)
    toast.success("Профіль збережено")
  }

  const previewName = getFullName(draft)

  return (
    <form onSubmit={handleSubmit}>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Особисті дані</CardTitle>
          <CardDescription>
            Ця інформація видна іншим людям у вашому профілі.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal" className="items-center gap-4">
              <Avatar className="size-16">
                {draft.avatarUrl && (
                  <AvatarImage src={draft.avatarUrl} alt={previewName} />
                )}
                <AvatarFallback className="text-xl">
                  {getInitials(previewName) || "?"}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload2Regular />
                    Завантажити фото
                  </Button>
                  {draft.avatarUrl && (
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => update("avatarUrl", undefined)}
                    >
                      <Delete2Regular />
                      Видалити
                    </Button>
                  )}
                </div>
                <FieldDescription>
                  JPG або PNG, до {AVATAR_LIMIT_MB} МБ.
                </FieldDescription>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg"
                className="hidden"
                onChange={handleAvatarChange}
              />
            </Field>

            <FieldSeparator />

            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="first-name">Ім’я</FieldLabel>
                <Input
                  id="first-name"
                  autoComplete="given-name"
                  required
                  value={draft.firstName}
                  onChange={(event) => update("firstName", event.target.value)}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="last-name">Прізвище</FieldLabel>
                <Input
                  id="last-name"
                  autoComplete="family-name"
                  value={draft.lastName}
                  onChange={(event) => update("lastName", event.target.value)}
                />
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="username">Нікнейм</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <InputGroupText>@</InputGroupText>
                </InputGroupAddon>
                <InputGroupInput
                  id="username"
                  autoComplete="username"
                  value={draft.username}
                  onChange={(event) => update("username", event.target.value)}
                />
              </InputGroup>
              <FieldDescription>
                Посилання на профіль: example.com/@{draft.username || "нікнейм"}
              </FieldDescription>
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="email">Пошта</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <MailRegular />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={draft.email}
                    onChange={(event) => update("email", event.target.value)}
                  />
                </InputGroup>
              </Field>
              <Field>
                <FieldLabel htmlFor="phone">Телефон</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <PhoneRegular />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    value={draft.phone}
                    onChange={(event) => update("phone", event.target.value)}
                  />
                </InputGroup>
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="role">Посада</FieldLabel>
                <Select
                  items={roles}
                  value={draft.role}
                  onValueChange={(value) => update("role", String(value))}
                >
                  <SelectTrigger id="role" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {roles.map((role) => (
                        <SelectItem key={role.value} value={role.value}>
                          {role.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel htmlFor="birthday">Дата народження</FieldLabel>
                <Popover open={birthdayOpen} onOpenChange={setBirthdayOpen}>
                  <PopoverTrigger
                    render={
                      <Button
                        id="birthday"
                        type="button"
                        variant="outline"
                        className="w-full justify-between font-normal"
                      />
                    }
                  >
                    {draft.birthday
                      ? format(draft.birthday, "d MMMM yyyy", { locale: ukDateFns })
                      : "Оберіть дату"}
                    <Calendar2Regular className="text-muted-foreground" />
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      locale={uk}
                      captionLayout="dropdown"
                      startMonth={new Date(1940, 0)}
                      endMonth={new Date()}
                      selected={draft.birthday}
                      defaultMonth={draft.birthday}
                      onSelect={(date) => {
                        update("birthday", date)
                        setBirthdayOpen(false)
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="website">Сайт</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <InputGroupText>https://</InputGroupText>
                  </InputGroupAddon>
                  <InputGroupInput
                    id="website"
                    autoComplete="url"
                    placeholder="example.com"
                    value={draft.website}
                    onChange={(event) => update("website", event.target.value)}
                  />
                </InputGroup>
              </Field>
              <Field>
                <FieldLabel htmlFor="city">Місто</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <MapPinRegular />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="city"
                    autoComplete="address-level2"
                    value={draft.city}
                    onChange={(event) => update("city", event.target.value)}
                  />
                </InputGroup>
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="bio">Про себе</FieldLabel>
              <InputGroup>
                <InputGroupTextarea
                  id="bio"
                  rows={4}
                  maxLength={BIO_LIMIT}
                  placeholder="Кілька слів про вас"
                  value={draft.bio}
                  onChange={(event) => update("bio", event.target.value)}
                />
                <InputGroupAddon align="block-end">
                  <InputGroupText className="ml-auto text-xs">
                    {draft.bio.length} з {BIO_LIMIT} символів
                  </InputGroupText>
                </InputGroupAddon>
              </InputGroup>
            </Field>
          </FieldGroup>
        </CardContent>

        <CardFooter className="justify-end gap-2 border-t py-4">
          <Button type="button" variant="outline" onClick={() => setDraft(profile)}>
            Скасувати
          </Button>
          <Button type="submit">Зберегти</Button>
        </CardFooter>
      </Card>
    </form>
  )
}
