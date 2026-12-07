export type Profile = {
  firstName: string
  lastName: string
  username: string
  email: string
  phone: string
  website: string
  city: string
  role: string
  birthday: Date | undefined
  bio: string
  avatarUrl: string | undefined
}

export const initialProfile: Profile = {
  firstName: "Карина",
  lastName: "Опанасюк",
  username: "karyna.design",
  email: "karyna.opanasiuk@example.com",
  phone: "+380 67 123 45 67",
  website: "karyna.design",
  city: "Київ, Україна",
  role: "product-designer",
  birthday: new Date(1995, 2, 12),
  bio: "Продуктова дизайнерка. Люблю дизайн-системи, прототипи в коді та чисті інтерфейси.",
  avatarUrl: undefined,
}

export const roles = [
  { value: "product-designer", label: "Продуктова дизайнерка" },
  { value: "design-engineer", label: "Дизайн-інженерка" },
  { value: "frontend", label: "Фронтенд-розробниця" },
  { value: "manager", label: "Менеджерка продукту" },
]

export function getFullName(profile: Pick<Profile, "firstName" | "lastName">) {
  return [profile.firstName, profile.lastName].filter(Boolean).join(" ").trim()
}

export function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}
