import type { FormEvent } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"

const channels = [
  {
    id: "push",
    title: "Сповіщення в браузері",
    description: "Спливні повідомлення, коли сайт відкритий.",
    defaultChecked: true,
  },
  {
    id: "email",
    title: "Листи на пошту",
    description: "Важливі події, коли вас немає на сайті.",
    defaultChecked: true,
  },
  {
    id: "marketing",
    title: "Новини та пропозиції",
    description: "Не частіше ніж раз на місяць.",
    defaultChecked: false,
  },
]

const topics = [
  { id: "comments", label: "Нові коментарі до моїх робіт", defaultChecked: true },
  { id: "mentions", label: "Коли мене згадують", defaultChecked: true },
  { id: "followers", label: "Нові підписники", defaultChecked: false },
  { id: "product", label: "Оновлення продукту", defaultChecked: false },
]

const digests = [
  { value: "daily", label: "Щодня" },
  { value: "weekly", label: "Раз на тиждень" },
  { value: "never", label: "Не надсилати" },
]

export function NotificationsTab() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    toast.success("Налаштування сповіщень збережено")
  }

  return (
    <form onSubmit={handleSubmit}>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Сповіщення</CardTitle>
          <CardDescription>Оберіть, про що і як вам повідомляти.</CardDescription>
        </CardHeader>

        <CardContent>
          <FieldGroup>
            <FieldSet>
              <FieldLegend>Канали</FieldLegend>
              <FieldGroup className="gap-4">
                {channels.map((channel) => (
                  <Field key={channel.id} orientation="horizontal">
                    <FieldContent>
                      <FieldLabel htmlFor={`channel-${channel.id}`}>
                        {channel.title}
                      </FieldLabel>
                      <FieldDescription>{channel.description}</FieldDescription>
                    </FieldContent>
                    <Switch
                      id={`channel-${channel.id}`}
                      defaultChecked={channel.defaultChecked}
                    />
                  </Field>
                ))}
              </FieldGroup>
            </FieldSet>

            <FieldSeparator />

            <FieldSet>
              <FieldLegend>Повідомляти мене про</FieldLegend>
              <FieldGroup className="gap-4">
                {topics.map((topic) => (
                  <Field key={topic.id} orientation="horizontal">
                    <Checkbox
                      id={`topic-${topic.id}`}
                      defaultChecked={topic.defaultChecked}
                    />
                    <FieldLabel htmlFor={`topic-${topic.id}`} className="font-normal">
                      {topic.label}
                    </FieldLabel>
                  </Field>
                ))}
              </FieldGroup>
            </FieldSet>

            <FieldSeparator />

            <FieldSet>
              <FieldLegend>Лист-підсумок</FieldLegend>
              <FieldDescription>
                Короткий огляд усього, що сталося за період.
              </FieldDescription>
              <RadioGroup defaultValue="weekly">
                {digests.map((digest) => (
                  <Field key={digest.value} orientation="horizontal">
                    <RadioGroupItem value={digest.value} id={`digest-${digest.value}`} />
                    <FieldLabel htmlFor={`digest-${digest.value}`} className="font-normal">
                      {digest.label}
                    </FieldLabel>
                  </Field>
                ))}
              </RadioGroup>
            </FieldSet>
          </FieldGroup>
        </CardContent>

        <CardFooter className="justify-end border-t py-4">
          <Button type="submit">Зберегти</Button>
        </CardFooter>
      </Card>
    </form>
  )
}
